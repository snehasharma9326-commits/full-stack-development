
import React, { useState } from 'react'
import StudentCard from '../components/StudentCard'
import AddStudent from '../components/AddStudent'
import './Dashboard.css'

const Dashboard = ({ students, setStudents }) => {

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)

  const addStudent = (student) => {
    const newStudent = {
      ...student,
      id: Date.now()
    }

    setStudents((prev) => [...prev, newStudent])
    setShowForm(false)
  }

  const deleteStudent = (id) => {
    setStudents((prev) =>
      prev.filter((student) => student.id !== id)
    )
  }

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.course.toLowerCase().includes(search.toLowerCase()) ||
    String(student.id).includes(search)
  )

  const activeStudents = students.filter(
    (student) => student.status === 'Active'
  ).length

  const inactiveStudents = students.length - activeStudents

  return (
    <div className="dashboard-page">

      <div className="dashboard-heading">
        <div>
          <h1>Student Dashboard</h1>
          <p>Welcome back! Manage all your students here.</p>
        </div>

        <button
          className="add-student-btn"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Close Form' : '+ Add Student'}
        </button>
      </div>

      {/* Statistics */}
      <div className="dashboard-stats">

        <div className="dashboard-stat-card total-card">
          <div className="stat-icon">👨‍🎓</div>
          <p>Total Students</p>
          <h2>{students.length}</h2>
          <span>Registered Students</span>
        </div>

        <div className="dashboard-stat-card active-card">
          <div className="stat-icon">✅</div>
          <p>Active Students</p>
          <h2>{activeStudents}</h2>
          <span>Currently Active</span>
        </div>

        <div className="dashboard-stat-card inactive-card">
          <div className="stat-icon">⏸️</div>
          <p>Inactive Students</p>
          <h2>{inactiveStudents}</h2>
          <span>Currently Inactive</span>
        </div>

      </div>

      {/* Add Student Form */}
      {showForm && (
        <AddStudent
          addStudent={addStudent}
          closeForm={() => setShowForm(false)}
        />
      )}

      {/* Search */}
      <div className="dashboard-search">
        <input
          type="text"
          placeholder="Search by student name, course or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Student List */}
      <div className="student-list-heading">
        <div>
          <h2>All Students</h2>
          <p>Manage your student records</p>
        </div>

        <span className="student-count">
          Showing {filteredStudents.length} Students
        </span>
      </div>

      {filteredStudents.length > 0 ? (

        <div className="dashboard-student-grid">

          {filteredStudents.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              deleteStudent={deleteStudent}
            />
          ))}

        </div>

      ) : (

        <div className="no-students">
          <h2>No Students Found!</h2>
          <p>Try searching with another name, course or ID.</p>
        </div>

      )}

    </div>
  )
}

export default Dashboard

