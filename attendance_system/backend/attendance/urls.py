from django.urls import path, include
from .views import SignupView, CustomLoginView,RecognizeFaceAPIView
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import StudentViewSet,TrainModelView
from rest_framework_simplejwt.views import TokenObtainPairView

router = DefaultRouter()
router.register(r'students', StudentViewSet, basename='student')
urlpatterns = [
    path('signup/', SignupView.as_view(), name='signup'),
    path('login/', CustomLoginView.as_view(), name='login'),
    path('', include(router.urls)),
     path('students/<str:Student_id>/generate_dataset/', 
         StudentViewSet.as_view({'post': 'generate_dataset'}), 
         name='generate-dataset'),
         path('train-model/', TrainModelView.as_view(), name='train-model'),
    path('recognize-face/', RecognizeFaceAPIView.as_view(), name='recognize-face'),
    #  path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),

    
]





