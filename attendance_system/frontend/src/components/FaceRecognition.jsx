import React, { useRef, useState } from 'react';
import Webcam from 'react-webcam';

import axios from 'axios';

function FaceRecognition() {
   const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const [studentInfo, setStudentInfo] = useState(null);
  const [faceBox, setFaceBox] = useState(null);
  const [error, setError] = useState(null);

  const capture = async () => {
  const imageSrc = webcamRef.current.getScreenshot();

  try {
    const token = localStorage.getItem('accessToken');
    console.log(token)
    const response = await axios.post(
      "http://localhost:8000/api/recognize-face/",
      { image: imageSrc },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.data && response.data.id) {
      setStudentInfo(response.data);
      setError(null);

      drawFaceBox(
        "green",
        `Name: ${response.data.name}`,
        `Roll No: ${response.data.roll}`,
        `Department: ${response.data.department}`
      );
    }
  } catch (err) {
    if (err.response && err.response.data && err.response.data.error) {
      setError(err.response.data.error);
      setStudentInfo(null);
      drawFaceBox("red", "Unknown");
    } else {
      console.error("Error:", err); // Catch non-response errors
    }
  }
};
 

  const drawFaceBox = (color, ...labels) => {
  const canvas = canvasRef.current;
  const ctx = canvas.getContext("2d");
  const width = webcamRef.current.video.videoWidth;
  const height = webcamRef.current.video.videoHeight;
  canvas.width = width;
  canvas.height = height;

  // Clear previous drawings
  ctx.clearRect(0, 0, width, height);

  // Define box position (centered for now)
  const boxWidth = 200;
  const boxHeight = 200;
  const x = width / 2 - boxWidth / 2;
  const y = height / 2 - boxHeight / 2;

  // Draw bounding box
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, boxWidth, boxHeight);

  // Draw each label above the box
  ctx.fillStyle = color;
  ctx.font = "18px Arial";

  labels.forEach((label, i) => {
    ctx.fillText(label, x, y - (10 + i * 22));
  });
};


  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 space-y-6">
      <h1 className="text-3xl font-bold">Face Recognition Login</h1>

      <div className="relative w-[640px] h-[480px]">
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          width={640}
          height={480}
          className="rounded-lg"
          videoConstraints={{ facingMode: "user" }}
        />
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-full"
        />
      </div>

      <button
        onClick={capture}
        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Capture & Recognize
      </button>

      {studentInfo && (
        <div className="p-4 bg-green-100 text-green-900 rounded shadow">
          <p><strong>Name:</strong> {studentInfo.name}</p>
          <p><strong>Roll:</strong> {studentInfo.roll}</p>
          <p><strong>Department:</strong> {studentInfo.department}</p>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-100 text-red-900 rounded shadow">
          {error}
        </div>
      )}
    </div>
  );
};

export default FaceRecognition;
