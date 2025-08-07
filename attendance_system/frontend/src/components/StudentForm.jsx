import React, { useState, useEffect } from 'react';
import { 
  User, GraduationCap, Phone, MapPin, UserCheck, 
  Calendar, Mail, BookOpen, Users, Award, 
  CheckCircle, AlertCircle, ChevronDown 
} from 'lucide-react';

const StudentForm = ({ student, onSave, onReset }) => {
  // Define all dropdown options
  const departmentOptions = ["Select Department", "Computer Science", "IT", "Civil", "Mechanical", "Electrical"];
  const courseOptions = ["Select Course", "B.Tech", "B.Sc", "B.Com", "M.Tech", "M.Sc", "MBA"];
  const yearOptions = ["Select Year", "1st", "2nd", "3rd", "4th"];
  const semesterOptions = ["Select Semester", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"];
  const divisionOptions = ["A", "B", "Other"];
  const genderOptions = ["Male", "Female", "Transgender"];
  const photoSampleOptions = ["Yes", "No"];

  // Initialize form data
  const [formData, setFormData] = useState({
    Dep: "Select Department",
    Course: "Select Course",
    Year: "Select Year",
    Semester: "Select Semester",
    Student_id: "",
    Name: "",
    Division: "A",
    Roll: "",
    Gender: "Male",
    Dob: "",
    Email: "",
    Phone: "",
    Address: "",
    Teacher: "",
    PhotoSample: "No"
  });

  const [validationErrors, setValidationErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Update form when student prop changes
  useEffect(() => {
    if (student) {
      setFormData({
        Dep: student.Dep || "Select Department",
        Course: student.Course || "Select Course",
        Year: student.Year || "Select Year",
        Semester: student.Semester || "Select Semester",
        Student_id: student.Student_id,
        Name: student.Name,
        Division: student.Division || "A",
        Roll: student.Roll,
        Gender: student.Gender || "Male",
        Dob: student.Dob || "",
        Email: student.Email || "",
        Phone: student.Phone || "",
        Address: student.Address || "",
        Teacher: student.Teacher || "",
        PhotoSample: student.PhotoSample || "No"
      });
    } else {
      // Reset form when adding new student
      setFormData({
        Dep: "Select Department",
        Course: "Select Course",
        Year: "Select Year",
        Semester: "Select Semester",
        Student_id: "",
        Name: "",
        Division: "A",
        Roll: "",
        Gender: "Male",
        Dob: "",
        Email: "",
        Phone: "",
        Address: "",
        Teacher: "",
        PhotoSample: "No"
      });
    }
    setValidationErrors({});
  }, [student]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear validation error when user starts typing
    if (validationErrors[name]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const errors = {};
    
    if (formData.Dep === "Select Department") errors.Dep = "Department is required";
    if (formData.Course === "Select Course") errors.Course = "Course is required";
    if (formData.Year === "Select Year") errors.Year = "Year is required";
    if (formData.Semester === "Select Semester") errors.Semester = "Semester is required";
    if (!formData.Student_id.trim()) errors.Student_id = "Student ID is required";
    if (!formData.Name.trim()) errors.Name = "Name is required";
    
    // Email validation
    if (formData.Email && !/\S+@\S+\.\S+/.test(formData.Email)) {
      errors.Email = "Please enter a valid email address";
    }
    
    // Phone validation
    if (formData.Phone && !/^\d{10}$/.test(formData.Phone.replace(/\D/g, ''))) {
      errors.Phone = "Please enter a valid 10-digit phone number";
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    try {
      await onSave(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValidationErrors({});
    onReset();
  };

  const FormSection = ({ icon: Icon, title, children, gradient }) => (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <div className={`px-6 py-4 ${gradient} border-b border-gray-200`}>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white bg-opacity-20 rounded-lg">
            <Icon className="h-5 w-5 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
      </div>
      <div className="p-6">
        {children}
      </div>
    </div>
  );

  const InputField = ({ label, name, type = "text", required = false, options = null, placeholder, rows }) => {
    const hasError = validationErrors[name];
    const isRequired = required || ['Dep', 'Course', 'Year', 'Semester', 'Student_id', 'Name'].includes(name);
    
    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {isRequired && <span className="text-red-500 ml-1">*</span>}
        </label>
        
        {options ? (
          <div className="relative">
            <select
              name={name}
              value={formData[name]}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors appearance-none ${
                hasError ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
              }`}
            >
              {options.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>
        ) : type === 'textarea' ? (
          <textarea
            name={name}
            value={formData[name]}
            onChange={handleChange}
            rows={rows || 3}
            placeholder={placeholder}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors resize-none ${
              hasError ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
            }`}
          />
        ) : (
          <input
            type={type}
            name={name}
            value={formData[name]}
            onChange={handleChange}
            placeholder={placeholder}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors ${
              hasError ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
            }`}
          />
        )}
        
        {hasError && (
          <div className="flex items-center gap-2 text-red-600 text-sm">
            <AlertCircle className="h-4 w-4" />
            <span>{validationErrors[name]}</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Academic Information */}
        <FormSection 
          icon={GraduationCap} 
          title="Academic Information" 
          gradient="bg-gradient-to-r from-indigo-500 to-purple-600"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField
              label="Department"
              name="Dep"
              options={departmentOptions}
              required
            />
            <InputField
              label="Course"
              name="Course"
              options={courseOptions}
              required
            />
            <InputField
              label="Year"
              name="Year"
              options={yearOptions}
              required
            />
            <InputField
              label="Semester"
              name="Semester"
              options={semesterOptions}
              required
            />
            <InputField
              label="Division"
              name="Division"
              options={divisionOptions}
            />
            <InputField
              label="Roll Number"
              name="Roll"
              placeholder="Enter roll number"
            />
          </div>
        </FormSection>

        {/* Personal Information */}
        <FormSection 
          icon={User} 
          title="Personal Information" 
          gradient="bg-gradient-to-r from-blue-500 to-cyan-600"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField
              label="Student ID"
              name="Student_id"
              placeholder="Enter student ID"
              required
            />
            <InputField
              label="Full Name"
              name="Name"
              placeholder="Enter full name"
              required
            />
            <InputField
              label="Gender"
              name="Gender"
              options={genderOptions}
            />
            <InputField
              label="Date of Birth"
              name="Dob"
              type="date"
            />
          </div>
        </FormSection>

        {/* Contact Information */}
        <FormSection 
          icon={Phone} 
          title="Contact Information" 
          gradient="bg-gradient-to-r from-green-500 to-teal-600"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <InputField
              label="Email Address"
              name="Email"
              type="email"
              placeholder="Enter email address"
            />
            <InputField
              label="Phone Number"
              name="Phone"
              type="tel"
              placeholder="Enter 10-digit phone number"
            />
          </div>
          <InputField
            label="Address"
            name="Address"
            type="textarea"
            placeholder="Enter full address"
            rows={3}
          />
        </FormSection>

        {/* Additional Information */}
        <FormSection 
          icon={BookOpen} 
          title="Additional Information" 
          gradient="bg-gradient-to-r from-orange-500 to-red-600"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField
              label="Teacher/Advisor"
              name="Teacher"
              placeholder="Enter teacher's name"
            />
            <InputField
              label="Photo Sample Status"
              name="PhotoSample"
              options={photoSampleOptions}
            />
          </div>
        </FormSection>

        {/* Form Actions */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-4 justify-end">
            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              disabled={isSubmitting}
            >
              Reset Form
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  {student ? "Updating..." : "Saving..."}
                </>
              ) : (
                <>
                  <CheckCircle className="h-4 w-4" />
                  {student ? "Update Student" : "Save Student"}
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Form Summary */}
      <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Users className="h-5 w-5" />
          Form Summary
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className={`h-3 w-3 rounded-full ${formData.Name ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            <span className="text-gray-600">Personal Info: {formData.Name ? 'Complete' : 'Incomplete'}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`h-3 w-3 rounded-full ${formData.Dep !== "Select Department" ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            <span className="text-gray-600">Academic Info: {formData.Dep !== "Select Department" ? 'Complete' : 'Incomplete'}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`h-3 w-3 rounded-full ${formData.Email || formData.Phone ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            <span className="text-gray-600">Contact Info: {formData.Email || formData.Phone ? 'Complete' : 'Optional'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentForm;