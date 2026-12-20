
import React from 'react'

const StudentCard = ({ student, deleteStudent }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300">

      <div className="flex justify-center">
        <img
          src={student.image}
          alt={student.name}
          className="w-24 h-24 rounded-full object-cover border-4 border-indigo-100"
          onError={(e) => {
            e.currentTarget.src = 'https://placehold.co/200x200?text=Student'
          }}
        />
      </div>

      <div className="text-center mt-3">

        <h2 className="text-xl font-bold text-gray-800">
          {student.name}
        </h2>

        <p className="text-sm text-indigo-600 font-semibold mt-1">
          Student ID: {student.id}
        </p>

        <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
          student.status === 'Active'
            ? 'bg-green-100 text-green-700'
            : 'bg-red-100 text-red-700'
        }`}>
          {student.status}
        </span>

      </div>

      <div className="mt-5 space-y-3">

        <div>
          <p className="text-xs text-gray-400 font-bold">
            COURSE
          </p>
          <p className="text-sm text-gray-700 font-medium">
            {student.course}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-400 font-bold">
            MOBILE NUMBER
          </p>
          <a
            href={`tel:${student.mobile}`}
            className="text-sm text-gray-700 hover:text-indigo-600"
          >
            {student.mobile}
          </a>
        </div>

        <div>
          <p className="text-xs text-gray-400 font-bold">
            EMAIL ADDRESS
          </p>
          <a
            href={`mailto:${student.email}`}
            className="text-sm text-gray-700 break-all hover:text-indigo-600"
          >
            {student.email}
          </a>
        </div>

      </div>

      <button
        onClick={() => deleteStudent(student.id)}
        className="w-full mt-5 bg-red-500 text-white py-2 rounded-lg font-semibold hover:bg-red-600 transition"
      >
        Delete Student
      </button>

    </div>
  )
}

export default StudentCard
