
import React from 'react';
import './Card.css';

const Card = ({ employees }) => {
  return (
    <div className="employee-container">

      <div className="employee-heading">
        <h1>Our Employees</h1>
        <p>Meet Our Professional Team</p>
        <h3>Total Employees: {employees.length}</h3>
      </div>

      <div className="employee-grid">

        {employees.map((employee) => (

          <div className="employee-card" key={employee.id}>

            <img
              src={employee.image}
              alt={employee.name}
              className="employee-image"
              onError={(e) => {
                e.target.src = "https://placehold.co/300x300?text=Employee";
              }}
            />

            <h2>{employee.name}</h2>

            <p>
              <strong>Employee ID:</strong> {employee.employeeId}
            </p>

            <p>
              <strong>Mobile:</strong> {employee.phone}
            </p>

            <p className="employee-email">
              <strong>Email:</strong> {employee.email}
            </p>

            <p>
              <strong>Department:</strong> {employee.department}
            </p>

            <p>
              <strong>Designation:</strong> {employee.designation}
            </p>

            <a
              href={`mailto:${employee.email}`}
              className="email-button"
            >
              Contact Employee
            </a>

          </div>

        ))}

      </div>
    </div>
  );
};

export default Card;
