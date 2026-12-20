
import React from 'react'
import './About.css'

const About = () => {
  return (
    <div className="about-page">

      <div className="about-header">
        <h1>About <span>StudentHub</span></h1>
        <p>A simple and smart student management platform.</p>
      </div>

      <div className="about-container">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=700"
            alt="Students in classroom"
          />
        </div>

        <div className="about-content">
          <h2>Who We Are</h2>

          <p>
            StudentHub is a Student Management System designed
            to make student data management simple and organized.
          </p>

          <p>
            It allows users to add student details, search
            records, view student status and delete records.
          </p>

          <div className="about-features">
            <h3>What We Provide</h3>

            <ul>
              <li>✓ Add and manage student records</li>
              <li>✓ Search students easily</li>
              <li>✓ Track active and inactive students</li>
              <li>✓ Responsive dashboard interface</li>
            </ul>
          </div>
        </div>

      </div>

      <div className="about-tech">
        <h2>Technologies Used</h2>

        <div className="tech-list">
          <span>React JS</span>
          <span>JavaScript</span>
          <span>Tailwind CSS</span>
          <span>CSS3</span>
          <span>React Router</span>
        </div>
      </div>

    </div>
  )
}

export default About
