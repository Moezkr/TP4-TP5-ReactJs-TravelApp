import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import StarRating from './StarRating'

function Details({ destinations }) {
  const { id } = useParams()
  const navigate = useNavigate()

  const destination = destinations.find((item) => String(item.id) === String(id))

  if (!destination) {
    return (
      <div className="container py-5 text-center">
        <h3 className="text-danger mb-4">Destination not found</h3>
        <button className="btn btn-pink" onClick={() => navigate('/')}>
          Return Home
        </button>
      </div>
    )
  }

  return (
    <div className="container py-5">
      <div className="card shadow-sm border-0 overflow-hidden">
        <div className="row g-0">
          <div className="col-lg-6">
            <img
              src={destination.image}
              alt={destination.titre}
              className="img-fluid w-100 h-100"
              style={{ objectFit: 'cover', minHeight: '380px', maxHeight: '520px' }}
              onError={(e) => {
                e.target.onerror = null
                e.target.src = '/images/Tokyo Sunset with Mount Fuji.png'
              }}
            />
          </div>
          <div className="col-lg-6 p-4 p-md-5 d-flex flex-column justify-content-between">
            <div>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="badge bg-pink text-white px-3 py-2 fs-6">
                  {destination.country}
                </span>
                <span className="fs-4 fw-bold text-success">
                  ${destination.prix}
                </span>
              </div>

              <h2 className="fw-bold mb-3">{destination.titre}</h2>

              <div className="mb-3">
                <StarRating rating={destination.rating} />
              </div>

              <p className="text-muted mb-4 fs-5">
                {destination.description}
              </p>

              <ul className="list-group list-group-flush border-top border-bottom py-2 mb-4">
                <li className="list-group-item d-flex justify-content-between align-items-center px-0">
                  <span className="fw-semibold text-secondary">Country:</span>
                  <span className="fw-bold">{destination.country}</span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center px-0">
                  <span className="fw-semibold text-secondary">Flight Duration:</span>
                  <span className="fw-bold">{destination.flightDuration}</span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center px-0">
                  <span className="fw-semibold text-secondary">Airline:</span>
                  <span className="fw-bold">{destination.airline}</span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center px-0">
                  <span className="fw-semibold text-secondary">Best Season:</span>
                  <span className="fw-bold">{destination.bestSeason}</span>
                </li>
              </ul>
            </div>

            <div className="d-flex gap-3">
              <button
                className="btn btn-pink btn-lg px-4"
                onClick={() => navigate('/')}
              >
                Return Home
              </button>
              <button
                className="btn btn-outline-secondary btn-lg px-4"
                onClick={() => navigate('/destinations')}
              >
                Back to Destinations
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Details
