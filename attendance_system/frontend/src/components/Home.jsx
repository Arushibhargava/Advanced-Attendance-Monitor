import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Brain, Camera, Plus, Edit3, Trash2, UserCheck, AlertCircle, CheckCircle, Search } from 'lucide-react';
import StudentForm from './StudentForm';
import FaceCapture from './FaceCapture';
import FaceRecognition from './FaceRecognition';
import TrainModel from './TrainModel';

axios.defaults.baseURL = 'http://localhost:8000/api';

function Home() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showFaceCapture, setShowFaceCapture] = useState(false);
  const [activeTab, setActiveTab] = useState('students');
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('accessToken');
      const response = await axios.get('/students/' ,{
  headers: {
    Authorization: `Bearer ${token}`
  }
});
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (studentData) => {
    try {
      setIsLoading(true);
      if (selectedStudent) {
        await axios.put(`/students/${selectedStudent.Student_id}/`, studentData);
      } else {
        await axios.post('/students/', studentData);
      }
      await fetchStudents();
      setSelectedStudent(null);
    } catch (error) {
      console.error('Error saving student:', error);
      alert('Error saving student: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (studentId) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        setIsLoading(true);
        await axios.delete(`/students/${studentId}/`);
        await fetchStudents();
        setSelectedStudent(null);
      } catch (error) {
        console.error('Error deleting student:', error);
        alert('Error deleting student: ' + error.message);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const startFaceCapture = () => {
    if (!selectedStudent) {
      alert('Please save the student first before generating dataset');
      return;
    }
    setShowFaceCapture(true);
  };

  const filteredStudents = students.filter(student =>
    student.Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.Dep.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.Course.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.Roll.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const tabs = [
    { id: 'students', label: 'Student Management', icon: Users, color: 'indigo' },
    { id: 'training', label: 'Model Training', icon: Brain, color: 'purple' },
    { id: 'recognition', label: 'Face Recognition', icon: Camera, color: 'green' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Enhanced Header */}
      <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 text-white shadow-xl">
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">Student Face Recognition System</h1>
              <p className="text-indigo-100 text-lg">Advanced AI-powered student identification and management</p>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <div className="text-right">
                <div className="text-2xl font-bold">{students.length}</div>
                <div className="text-indigo-200 text-sm">Total Students</div>
              </div>
              <div className="w-px h-12 bg-indigo-400"></div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-300">
                  {students.filter(s => s.PhotoSample === 'Yes').length}
                </div>
                <div className="text-indigo-200 text-sm">With Photos</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-10">
        {/* Enhanced Tab Navigation */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-6 py-4 rounded-xl font-medium transition-all duration-200 ${
                    isActive
                      ? `bg-${tab.color}-600 text-white shadow-lg transform scale-105`
                      : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300 hover:bg-gray-50 shadow-sm'
                  }`}
                >
                  <IconComponent className="h-5 w-5" />
                  <span className="hidden sm:block">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Students Tab */}
        {activeTab === 'students' && (
          <div className="space-y-8">
            {/* Student Form Card */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-indigo-100 rounded-xl">
                  <Plus className="h-6 w-6 text-indigo-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {selectedStudent ? 'Edit Student' : 'Add New Student'}
                </h2>
              </div>
              
              <StudentForm
                student={selectedStudent}
                onSave={handleSave}
                onReset={() => {
                  setSelectedStudent(null);
                  setShowFaceCapture(false);
                }}
              />

              {selectedStudent && (
                <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Student Actions</h3>
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => handleDelete(selectedStudent.Student_id)}
                      className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                      disabled={isLoading}
                    >
                      <Trash2 className="h-4 w-4" />
                      {isLoading ? 'Deleting...' : 'Delete Student'}
                    </button>
                    <button
                      onClick={startFaceCapture}
                      className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                      disabled={isLoading}
                    >
                      <Camera className="h-4 w-4" />
                      Generate Face Dataset
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Face Capture */}
            {showFaceCapture && selectedStudent && (
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <FaceCapture
                  studentId={selectedStudent.Student_id}
                  onComplete={() => {
                    setShowFaceCapture(false);
                    fetchStudents();
                  }}
                />
              </div>
            )}

            {/* Student Records */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <h2 className="text-2xl font-bold text-gray-800">Student Records</h2>
                  <div className="flex gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search students..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student Info</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Roll Number</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Photo Status</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredStudents.map((student) => (
                      <tr key={student.Student_id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center">
                              <span className="text-indigo-600 font-medium text-sm">
                                {student.Name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">{student.Name}</div>
                              <div className="text-sm text-gray-500">ID: {student.Student_id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">{student.Dep}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{student.Course}</td>
                        <td className="px-6 py-4 text-sm font-mono text-gray-700">{student.Roll}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            {student.PhotoSample === 'Yes' ? (
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            ) : (
                              <AlertCircle className="h-5 w-5 text-red-500" />
                            )}
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              student.PhotoSample === 'Yes' 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {student.PhotoSample}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => {
                              setSelectedStudent(student);
                              // Scroll to form
                              document.getElementById('student-form').scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="flex items-center gap-1 text-indigo-600 hover:text-indigo-900 text-sm font-medium hover:bg-indigo-50 px-3 py-1 rounded-lg transition-colors"
                          >
                            <Edit3 className="h-4 w-4" />
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Training Tab */}
        {activeTab === 'training' && (
          <div className="bg-white p-10 rounded-2xl shadow-lg border border-gray-100">
            <TrainModel />
          </div>
        )}

        {/* Recognition Tab */}
        {activeTab === 'recognition' && (
          <div className="bg-white p-10 rounded-2xl shadow-lg border border-gray-100">
            <FaceRecognition />
          </div>
        )}
      </main>

      {/* Enhanced Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <p className="text-gray-300">© {new Date().getFullYear()} Student Face Recognition System</p>
              <p className="text-gray-400 text-sm">Powered by Advanced AI Technology</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-green-400">
                <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">System Online</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;