import React from 'react';
import axios from 'axios';

function TrainModel() {
  const handleTrain = async () => {
    const token = localStorage.getItem('accessToken');
    console.log(token)
    try {
      const res = await axios.post(
        'http://localhost:8000/api/train-model/',
        {}, // No body, but must still pass something (empty object)
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      alert(res.data.message);
    } catch (err) {
      alert("Training failed: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="p-4">
      <button
        onClick={handleTrain}
        className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
      >
        Train Dataset
      </button>
    </div>
  );
}

export default TrainModel;
