import React from 'react'

function Contact() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 p-4 p-md-5">
            <h2 className="fw-bold mb-4 text-center">Contact Us</h2>
            <p className="text-muted text-center mb-4">
              Have questions about your next destination or need support? Reach out to our travel team.
            </p>
            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <div className="p-3 border rounded text-center">
                  <div className="fs-3 mb-1">📍</div>
                  <h6 className="fw-bold">Address</h6>
                  <p className="small text-muted mb-0">Gabes, Tunisia</p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="p-3 border rounded text-center">
                  <div className="fs-3 mb-1">📧</div>
                  <h6 className="fw-bold">Email</h6>
                  <p className="small text-muted mb-0">contact@traveldestinations.tn</p>
                </div>
              </div>
            </div>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Name</label>
                <input type="text" className="form-control" placeholder="Your name" />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Email address</label>
                <input type="email" className="form-control" placeholder="name@example.com" />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Message</label>
                <textarea className="form-control" rows="4" placeholder="Your message..."></textarea>
              </div>
              <button type="submit" className="btn btn-pink w-100 py-2">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
