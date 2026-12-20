
import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {

  const linkStyle = ({ isActive }) =>
    `px-4 py-2 rounded-lg font-semibold transition ${
      isActive
        ? 'bg-white text-indigo-700'
        : 'text-white hover:bg-indigo-500'
    }`

  return (
    <nav className="bg-indigo-700 text-white px-6 py-5 shadow-lg">

      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">

        <h1 className="text-2xl font-bold">
          StudentHub
        </h1>

        <div className="flex gap-2 flex-wrap">

          <NavLink to="/" className={linkStyle}>
            Home
          </NavLink>

          <NavLink to="/dashboard" className={linkStyle}>
            Dashboard
          </NavLink>

          <NavLink to="/about" className={linkStyle}>
            About
          </NavLink>

        </div>

      </div>

    </nav>
  )
}

export default Navbar
