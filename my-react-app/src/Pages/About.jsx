
import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">

      <h1>About Us</h1>

      <p>
        Welcome to our Employee Management System.
        This project helps display employee information
        in a simple and organized way.
      </p>

      <h2>Our Purpose</h2>

      <p>
        Our purpose is to manage employee information
        such as Employee ID, Name, Mobile Number,
        Email, Department and Designation.
      </p>

      <h2>Our Features</h2>

      <ul>
        <li>20 Employee Cards</li>
        <li>Employee Profile Images</li>
        <li>Employee ID and Name</li>
        <li>Mobile Number and Email</li>
        <li>Department and Designation</li>
        <li>Responsive Design</li>
      </ul>

      <h2>Our Goal</h2>

      <p>
        To provide a simple and user-friendly
        Employee Management System.
      </p>

    </div>
  );
};

export default About;
