
import React, { useState } from 'react'

const AddStudent = ({ addStudent, closeForm }) => {

  const [formData, setFormData] = useState({
    name: '',
    course: '',
    mobile: '',
    email: '',
    image: '',
    status: 'Active'
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    addStudent({
      ...formData,
      image: formData.image.trim() ||
        'https://i.pravatar.cc/300?img=33'
    })

    setFormData({
      name: '',
      course: '',
      mobile: '',
      email: '',
      image: '',
      status: 'Active'
    })

    closeForm()
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-indigo-100">

      <h2 className="text-xl font-bold text-gray-800 mb-5">
        Add New Student
      </h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Student Name"
          required
          className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <input
          name="course"
          value={formData.course}
          onChange={handleChange}
          placeholder="Course Name"
          required
          className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <input
          name="mobile"
          type="tel"
          value={formData.mobile}
          onChange={handleChange}
          placeholder="Mobile Number"
          required
          className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email Address"
          required
          className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <input
          name="image"
          type="url"
          value={formData.image}
          onChange={handleChange}
          placeholder="Profile Image URL (Optional)"
          className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button
          type="submit"
          className="bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700"
        >
          Save Student
        </button>

        <button
          type="button"
          onClick={closeForm}
          className="bg-gray-200 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-300"
        >
          Cancel
        </button>

      </form>
    </div>
  )
}

export default AddStudent
