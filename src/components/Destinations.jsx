import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Modal, Button, Form } from 'react-bootstrap'
import StarRating from './StarRating'

function Destinations({ destinations, onAddDestination }) {
  const [searchTitle, setSearchTitle] = useState('')
  const [searchRating, setSearchRating] = useState(0)

  const [showModal, setShowModal] = useState(false)
  const [newTitre, setNewTitre] = useState('')
  const [newDescription, setNewDescription] = useState('')
  const [newPrix, setNewPrix] = useState('')
  const [newRating, setNewRating] = useState(5)
  const [newImage, setNewImage] = useState('')
  const [newCountry, setNewCountry] = useState('')
  const [newFlightDuration, setNewFlightDuration] = useState('')
  const [newAirline, setNewAirline] = useState('')
  const [newBestSeason, setNewBestSeason] = useState('')

  const handleClose = () => setShowModal(false)
  const handleShow = () => setShowModal(true)

  const handleAddSubmit = (e) => {
    e.preventDefault()
    if (!newTitre.trim()) return

    const newDestination = {
      id: Math.floor(Math.random() * 1000000).toString(),
      titre: newTitre,
      description: newDescription,
      prix: newPrix || '0',
      rating: Number(newRating) || 5,
      image: newImage || '/images/Tokyo Sunset with Mount Fuji.png',
      country: newCountry || 'Unknown',
      flightDuration: newFlightDuration || 'N/A',
      airline: newAirline || 'Standard Airways',
      bestSeason: newBestSeason || 'All year'
    }

    onAddDestination(newDestination)

    setNewTitre('')
    setNewDescription('')
    setNewPrix('')
    setNewRating(5)
    setNewImage('')
    setNewCountry('')
    setNewFlightDuration('')
    setNewAirline('')
    setNewBestSeason('')
    setShowModal(false)
  }

  const filteredDestinations = destinations.filter((dest) => {
    const matchesTitle = dest.titre.toLowerCase().includes(searchTitle.toLowerCase())
    const matchesRating = searchRating === 0 || dest.rating >= searchRating
    return matchesTitle && matchesRating
  })

  return (
    <div className="container py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Featured Destinations</h2>
          <p className="text-muted mb-0">Discover and explore top travel spots worldwide</p>
        </div>
        <Button className="btn btn-pink px-4 py-2" onClick={handleShow}>
          + Add Destination
        </Button>
      </div>

      <div className="card shadow-sm border-0 p-3 mb-4 bg-light">
        <div className="row g-3">
          <div className="col-md-7">
            <input
              type="text"
              className="form-control"
              placeholder="Search destination by title..."
              value={searchTitle}
              onChange={(e) => setSearchTitle(e.target.value)}
            />
          </div>
          <div className="col-md-5">
            <select
              className="form-select"
              value={searchRating}
              onChange={(e) => setSearchRating(Number(e.target.value))}
            >
              <option value={0}>Filter by rating: All Ratings</option>
              <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
              <option value={4}>⭐⭐⭐⭐ (4 Stars & above)</option>
              <option value={3}>⭐⭐⭐ (3 Stars & above)</option>
              <option value={2}>⭐⭐ (2 Stars & above)</option>
              <option value={1}>⭐ (1 Star & above)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {filteredDestinations.length > 0 ? (
          filteredDestinations.map((dest) => (
            <div key={dest.id} className="col-12 col-md-6 col-lg-3">
              <div className="card h-100 shadow-sm border-0 destination-card overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.titre}
                  className="card-img-top destination-img"
                  onError={(e) => {
                    e.target.onerror = null
                    e.target.src = '/images/Tokyo Sunset with Mount Fuji.png'
                  }}
                />
                <div className="card-body d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="card-title fw-bold mb-0 text-truncate" title={dest.titre}>
                        {dest.titre}
                      </h5>
                      <span className="badge bg-pink text-white ms-2">
                        {dest.country}
                      </span>
                    </div>

                    <div className="mb-2">
                      <StarRating rating={dest.rating} />
                    </div>

                    <p className="card-text text-muted small mb-3 description-clamp">
                      {dest.description}
                    </p>
                  </div>

                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="text-muted small">From</span>
                      <span className="fs-5 fw-bold text-success">${dest.prix}</span>
                    </div>
                    <Link
                      to={`/destinations/${dest.id}`}
                      className="btn btn-outline-pink w-100"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5">
            <h5 className="text-muted">No destinations match your search and rating criteria.</h5>
          </div>
        )}
      </div>

      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton className="custom-header text-white">
          <Modal.Title className="fw-bold">Add New Destination</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleAddSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Title (Titre)</Form.Label>
              <Form.Control
                type="text"
                required
                placeholder="e.g. Kyoto Gardens"
                value={newTitre}
                onChange={(e) => setNewTitre(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Country (Pays)</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g. Japan"
                value={newCountry}
                onChange={(e) => setNewCountry(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Price (Prix)</Form.Label>
              <Form.Control
                type="number"
                placeholder="e.g. 899"
                value={newPrix}
                onChange={(e) => setNewPrix(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Rating (1 to 5)</Form.Label>
              <Form.Select
                value={newRating}
                onChange={(e) => setNewRating(e.target.value)}
              >
                <option value={5}>5 Stars</option>
                <option value={4}>4 Stars</option>
                <option value={3}>3 Stars</option>
                <option value={2}>2 Stars</option>
                <option value={1}>1 Star</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Image URL (Web Link or Local Path)</Form.Label>
              <Form.Control
                type="text"
                placeholder="Paste web link from Google or local path"
                value={newImage}
                onChange={(e) => setNewImage(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Flight Duration</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g. 12h 30m"
                value={newFlightDuration}
                onChange={(e) => setNewFlightDuration(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Airline</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g. Air France / Emirates"
                value={newAirline}
                onChange={(e) => setNewAirline(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Best Season</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g. Spring / September"
                value={newBestSeason}
                onChange={(e) => setNewBestSeason(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Brief description of the destination..."
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button className="btn btn-pink" type="submit">
              Save Destination
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  )
}

export default Destinations
