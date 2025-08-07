# Create your views here.
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import SignupSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.authentication import JWTAuthentication
# Create your views here.
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import SignupSerializer
from rest_framework.permissions import AllowAny

class SignupView(APIView):
    permission_classes = [AllowAny] 
    def post(self, request):
        serializer = SignupSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "User registered successfully"}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model

User = get_user_model()

class CustomLoginView(APIView):
    permission_classes = [AllowAny] 
    def post(self, request):
        print("Login attempt with data:", request.data)
        username = request.data.get('username')
        password = request.data.get('password')
        print(f"Login attempt with username: {username}")
        if not username or not password:
            return Response({"error": "Username and password are required."}, status=status.HTTP_400_BAD_REQUEST)

        user = authenticate(username=username, password=password)

        if user is None:
            return Response({"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)

        refresh = RefreshToken.for_user(user)

        return Response({
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'username': user.username,
            'email': user.email,
            'name': user.name,
            'phone_number': user.phone_number,
        }, status=status.HTTP_200_OK)

# views.py

# Create your views here.

from rest_framework import viewsets, status
from rest_framework.response import Response
from .models import Student
from .serializers import StudentSerializer
import os
from django.conf import settings
import cv2
import numpy as np
class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer
    lookup_field = 'Student_id'
    authentication_classes = [JWTAuthentication]
    permission_classes = [AllowAny] 
    def get_queryset(self):
        queryset = Student.objects.all()
        roll_no = self.request.query_params.get('Roll', None)
        phone = self.request.query_params.get('Phone', None)

        if roll_no:
            queryset = queryset.filter(Roll=roll_no)
        if phone:
            queryset = queryset.filter(Phone=phone)
        return queryset

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)

    def get_haar_cascade_path(self):
        return os.path.join(settings.BASE_DIR, 'static', 'haar_cascades', 'haarcascade_frontalface_default.xml')

    def generate_dataset(self, request, *args, **kwargs):
        student = self.get_object()
        images = request.FILES.getlist('images')

        # Create dataset directory
        dataset_dir = os.path.join(settings.MEDIA_ROOT, 'datasets', student.Student_id)
        os.makedirs(dataset_dir, exist_ok=True)

        # Load Haar Cascade
        face_cascade = cv2.CascadeClassifier(self.get_haar_cascade_path())
        if face_cascade.empty():
            return Response({"error": "Failed to load Haar Cascade classifier"},
                            status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        saved_count = 0

        for i, image in enumerate(images):
            try:
                # Decode the uploaded image
                img_array = cv2.imdecode(np.frombuffer(image.read(), np.uint8), cv2.IMREAD_COLOR)
                if img_array is None:
                    continue

                # Convert to grayscale
                gray = cv2.cvtColor(img_array, cv2.COLOR_BGR2GRAY)

                # Detect faces in grayscale image
                faces = face_cascade.detectMultiScale(gray, scaleFactor=1.3, minNeighbors=5)

                for (x, y, w, h) in faces:
                    face = gray[y:y + h, x:x + w]  # Crop face from grayscale image
                    face_path = os.path.join(dataset_dir, f"face_{saved_count + 1}.jpg")
                    cv2.imwrite(face_path, face)  # Save in grayscale
                    saved_count += 1

            except Exception as e:
                print(f"Error processing image {i}: {e}")
                continue

        if saved_count == 0:
            return Response({"warning": "No faces detected in uploaded images."}, status=status.HTTP_400_BAD_REQUEST)

        student.PhotoSample = "Yes"
        student.save()

        return Response({"status": f"Dataset generated successfully with {saved_count} face(s)."},
                        status=status.HTTP_200_OK)
        
        
import os
import cv2
import numpy as np
from PIL import Image
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status


class TrainModelView(APIView):
    authentication_classes = [JWTAuthentication]
    permission_classes = [AllowAny] 
    def post(self, request):
        # Absolute path to media/datasets
        data_dir = os.path.join(settings.MEDIA_ROOT, 'datasets')
        if not os.path.exists(data_dir):
            return Response({"error": f"Dataset directory not found at {data_dir}."}, status=status.HTTP_404_NOT_FOUND)

        faces = []
        ids = []
        print("Dataset directory:", data_dir)
        print("Files in dataset:", os.listdir(data_dir))
        for root, dirs, files in os.walk(data_dir):
           for file in files:
                if file.endswith(('.jpg', '.png')):
                   path = os.path.join(root, file)
                   try:
                       img = Image.open(path).convert('L')
                       img_np = np.array(img, 'uint8')
                       id = int(os.path.basename(root))  # Folder name is the label
                       print(f"Processing {file} with ID {id}")
                       faces.append(img_np)
                       ids.append(id)
                   except Exception as e:
                       print(f"Error processing {file}: {e}")


        if not faces:
            return Response({"error": "No valid images found in dataset."}, status=status.HTTP_400_BAD_REQUEST)

        clf = cv2.face.LBPHFaceRecognizer_create()
        clf.train(faces, np.array(ids))
        
        classifier_path = os.path.join(settings.MEDIA_ROOT, 'classifier', 'classifier.xml')
        os.makedirs(os.path.dirname(classifier_path), exist_ok=True)
        clf.write(classifier_path)

        return Response({"message": "Training completed successfully."}, status=status.HTTP_200_OK)
# views.py

import cv2
import numpy as np
import base64
import io
from PIL import Image
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.core.exceptions import ObjectDoesNotExist
from .models import Student
from .serializers import StudentSerializer
import base64
import cv2
import numpy as np
import io
import os
from PIL import Image
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Student
from .serializers import StudentSerializer
from django.core.exceptions import ObjectDoesNotExist
import os
import base64
import io
import numpy as np
from PIL import Image
import cv2
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Student
from django.core.exceptions import ObjectDoesNotExist
from openpyxl import Workbook, load_workbook
from openpyxl.utils import get_column_letter
from datetime import datetime
import cv2
import csv
class RecognizeFaceAPIView(APIView):
    authentication_classes = [JWTAuthentication]
    permission_classes = [AllowAny] 
    def get_attendance_file_path(self):
        return os.path.join(settings.BASE_DIR, 'attendance.csv')
   
    def mark_attendance(self, student_id, roll, name, department):
        file_path = self.get_attendance_file_path()
        now = datetime.now()
        date_str = now.strftime("%d/%m/%Y")
        time_str = now.strftime("%H:%M:%S")

        # Create the CSV file with headers if it doesn't exist
        file_exists = os.path.exists(file_path)
        if not file_exists:
            with open(file_path, 'w', newline='') as f:
                writer = csv.writer(f)
                writer.writerow(['ID', 'Roll', 'Name', 'Department', 'Time', 'Date', 'Status'])

        # Check if student already marked present for today
        already_marked = False
        with open(file_path, 'r') as f:
            reader = csv.reader(f)
            for row in reader:
                if (
                    row and
                    row[0] == str(student_id) and
                    row[1] == roll and
                    row[2] == name and
                    row[3] == department and
                    row[5] == date_str
                ):
                    already_marked = True
                    break

        if not already_marked:
            with open(file_path, 'a', newline='') as f:
                writer = csv.writer(f)
                writer.writerow([student_id, roll, name, department, time_str, date_str, "Present"])

    def get_haar_cascade_path(self):
        return os.path.join(settings.BASE_DIR, 'static', 'haar_cascades', 'haarcascade_frontalface_default.xml')

    def get_classifier_path(self):
        return os.path.join(settings.MEDIA_ROOT, 'classifier', 'classifier.xml')

    def post(self, request):
        try:
            image_data = request.data.get('image')
            if not image_data:
                return Response({"error": "No image provided"}, status=400)

            format, imgstr = image_data.split(';base64,')
            image_bytes = base64.b64decode(imgstr)
            image = Image.open(io.BytesIO(image_bytes)).convert('L')
            img_np = np.array(image)

            haar_path = self.get_haar_cascade_path()
            if not os.path.exists(haar_path):
                return Response({"error": f"Haar cascade not found at {haar_path}"}, status=500)

            face_cascade = cv2.CascadeClassifier(haar_path)
            if face_cascade.empty():
                return Response({"error": "Failed to load Haar Cascade classifier"}, status=500)

            recognizer_path = self.get_classifier_path()
            if not os.path.exists(recognizer_path):
                return Response({"error": "Classifier file not found"}, status=500)

            recognizer = cv2.face.LBPHFaceRecognizer_create()
            recognizer.read(recognizer_path)

            faces = face_cascade.detectMultiScale(img_np, scaleFactor=1.1, minNeighbors=5)

            if len(faces) == 0:
                return Response({"error": "No face detected"}, status=400)

            # Try all detected faces
            for (x, y, w, h) in faces:
                roi = img_np[y:y+h, x:x+w]
                id_, conf = recognizer.predict(roi)

                if conf < 60:  # good match (lower confidence is better)
                    try:
                        student = Student.objects.get(Student_id=id_)
                        self.mark_attendance(
    student_id=student.Student_id,
    roll=student.Roll,
    name=student.Name,
    department=student.Dep
)
                        data = {
                            "id": student.Student_id,
                            "name": student.Name,
                            "roll": student.Roll,
                            "department": student.Dep,
                        }
                        return Response(data, status=200)
                    except ObjectDoesNotExist:
                        continue  # try next face

            return Response({"error": "Face not recognized or student not found"}, status=404)

        except Exception as e:
            return Response({"error": str(e)}, status=500)
