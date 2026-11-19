import React from 'react'
import { Link } from 'react-router-dom'

function Navigation() {
  return (
    <nav className="navbar navbar-expand navbar-dark custom-header shadow-sm" style={{ height: '70px' }}>
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/">
          ✈️ Travel Destinations
        </Link>
        <ul className="navbar-nav ms-auto gap-3">
          <li className="nav-item">
            <Link className="nav-link text-white fw-semibold" to="/">
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-white fw-semibold" to="/destinations">
              Destinations
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-white fw-semibold" to="/about">
              About
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-white fw-semibold" to="/contact">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
