import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home-hero">
      <Link
        to="/destinations"
        className="btn btn-pink btn-lg px-5 py-3 shadow fs-4 fw-semibold"
      >
        Explore Destinations
      </Link>
    </div>
  )
}

export default Home
