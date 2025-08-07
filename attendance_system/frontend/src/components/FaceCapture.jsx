import React, { useRef, useState } from 'react';
import axios from 'axios';

const FaceCapture = ({ studentId, onComplete }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [capturing, setCapturing] = useState(false);
  const [progress, setProgress] = useState(0);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = mediaStream;
      setStream(mediaStream);
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Could not access camera: " + err.message);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const captureImages = async () => {
    if (!capturing) {
      setCapturing(true);
      setProgress(0);
      
      const totalImages = 100; // Reduced from 100 for quicker testing
      const formData = new FormData();
      
      for (let i = 0; i < totalImages; i++) {
        await new Promise(resolve => setTimeout(resolve, 200));
        
        const canvas = canvasRef.current;
        const video = videoRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
        
        const blob = await new Promise(resolve => {
          canvas.toBlob(resolve, 'image/jpeg', 0.8);
        });
        
        formData.append('images', blob, `face_${i}.jpg`);
        setProgress(((i + 1) / totalImages) * 100);
      }
      
      try {
        await axios.post(`/students/${studentId}/generate_dataset/`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
        onComplete();
      } catch (error) {
        console.error('Error uploading images:', error);
        alert('Error generating dataset: ' + error.message);
      } finally {
        setCapturing(false);
        stopCamera();
      }
    }
  };

  return (
    <div className="face-capture">
      <h3>Capture Face Images for Student ID: {studentId}</h3>
      
      <video ref={videoRef} autoPlay playsInline muted />
      <canvas ref={canvasRef} style={{ display: 'none' }} />
      
      <div className="controls">
        {!stream ? (
          <button onClick={startCamera}>Start Camera</button>
        ) : (
          <>
            <button onClick={stopCamera}>Stop Camera</button>
            <button onClick={captureImages} disabled={capturing}>
              {capturing ? `Capturing... (${Math.round(progress)}%)` : 'Capture Face Images'}
            </button>
          </>
        )}
      </div>
      
      {capturing && (
        <div className="progress">
          <progress value={progress} max="100" />
          <span>{Math.round(progress)}% Complete</span>
        </div>
      )}
    </div>
  );
};

export default FaceCapture;