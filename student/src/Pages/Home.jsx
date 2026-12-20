
import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const Home = ({ students = [] }) => {
  const active = students.filter(
    (student) => student.status === 'Active'
  ).length

  return (
    <div className="home-page">

      <section className="home-hero">
        <div className="home-content">
          <h1>
            Welcome to <span>StudentHub</span>
          </h1>

          <p>
            Manage student records, track student information
            and organize everything in one place with our
            Student Management System.
          </p>

          <Link to="/dashboard" className="home-btn">
            Explore Dashboard →
          </Link>
        </div>

       <div className="home-image">
  <img
    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=700"
    alt="Students studying"
  />
</div>
      </section>

      <section className="home-stats">
        <div className="home-stat-card">
          <h2>{students.length}</h2>
          <p>Total Students</p>
        </div>

        <div className="home-stat-card">
          <h2>{active}</h2>
          <p>Active Students</p>
        </div>

        <div className="home-stat-card">
          <h2>{students.length - active}</h2>
          <p>Inactive Students</p>
        </div>
      </section>

      <section className="home-features">
        <h2>Our Features</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>Student Records</h3>
            <p>Manage all student information easily.</p>
          </div>

          <div className="feature-card">
            <h3>Easy Search</h3>
            <p>Find students using name, course or ID.</p>
          </div>

          <div className="feature-card">
            <h3>Dashboard</h3>
            <p>View student statistics in one place.</p>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Home
