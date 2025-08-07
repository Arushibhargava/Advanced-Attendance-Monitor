import React from 'react'
import AttendanceHomepage from './components/AttendanceHomepage'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Login from './components/Login';
import Home from './components/Home';
import Signup from './components/Signup';
const App = () => {
  return (
    <>
  
    <Router>
      <Routes>
        <Route path="/" element={<AttendanceHomepage />} />
        <Route path="/login" element={<Login/>} />
        <Route path='/home' element={<Home/>} />

        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
    </>
    
  )
}

export default App
