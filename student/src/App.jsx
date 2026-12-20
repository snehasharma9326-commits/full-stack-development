
import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import StudentCard from './components/StudentCard'
import AddStudent from './components/AddStudent'
import Home from './Pages/Home'
import About from './Pages/About'
import Dashboard from './Pages/Dashboard'
const initialStudents = [
  {
    id: 101,
    name: 'Rahul Sharma',
    course: 'B.Tech CSE',
    mobile: '9876543210',
    email: 'rahul@gmail.com',
    image: 'https://i.pravatar.cc/300?img=12',
    status: 'Active'
  },
  {
    id: 102,
    name: 'Priya Patel',
    course: 'B.Tech Data Analytics',
    mobile: '9876543211',
    email: 'priya@gmail.com',
    image: 'https://i.pravatar.cc/300?img=47',
    status: 'Active'
  },
  {
    id: 103,
    name: 'Amit Verma',
    course: 'BCA',
    mobile: '9876543212',
    email: 'amit@gmail.com',
    image: 'https://i.pravatar.cc/300?img=13',
    status: 'Inactive'
  },
  {
    id: 104,
    name: 'Neha Singh',
    course: 'B.Tech IT',
    mobile: '9876543213',
    email: 'neha@gmail.com',
    image: 'https://i.pravatar.cc/300?img=44',
    status: 'Active'
  },
  {
    id: 105,
    name: 'Rohan Gupta',
    course: 'MCA',
    mobile: '9876543214',
    email: 'rohan@gmail.com',
    image: 'https://i.pravatar.cc/300?img=14',
    status: 'Active'
  },
  {
    id: 106,
    name: 'Sneha Joshi',
    course: 'B.Tech CSE',
    mobile: '9876543215',
    email: 'sneha@gmail.com',
    image: 'https://i.pravatar.cc/300?img=45',
    status: 'Inactive'
  },
  {
    id: 107,
    name: 'Vikram Yadav',
    course: 'BCA',
    mobile: '9876543216',
    email: 'vikram@gmail.com',
    image: 'https://i.pravatar.cc/300?img=15',
    status: 'Active'
  },
  {
    id: 108,
    name: 'Anjali Mehta',
    course: 'B.Tech Data Analytics',
    mobile: '9876543217',
    email: 'anjali@gmail.com',
    image: 'https://i.pravatar.cc/300?img=46',
    status: 'Active'
  },
  {
    id: 109,
    name: 'Sanya Malhotra',
    course: 'MCA',
    mobile: '9876543218',
    email: 'karan@gmail.com',
    image: 'https://i.pravatar.cc/300?img=16',
    status: 'Inactive'
  },
  {
    id: 110,
    name: 'Pooja Deshmukh',
    course: 'B.Tech IT',
    mobile: '9876543219',
    email: 'pooja@gmail.com',
    image: 'https://i.pravatar.cc/300?img=48',
    status: 'Active'
  }
]

// MAIN APP COMPONENT
const App = () => {

  const [students, setStudents] = useState(initialStudents)

  return (
    <BrowserRouter basename="/full-stack-development">
      <div className="min-h-screen bg-slate-100">

        <Navbar />

        <Routes>
          <Route
            path="/"
            element={<Home students={students} />}
          />

          <Route
            path="/dashboard"
            element={
              <Dashboard
                students={students}
                setStudents={setStudents}
              />
            }
          />

          <Route
            path="/about"
            element={<About />}
          />
        </Routes>

      </div>
    </BrowserRouter>
  )
}

export default App



