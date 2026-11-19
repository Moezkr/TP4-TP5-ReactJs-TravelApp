import React from 'react'

function About() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 p-4 p-md-5">
            <h2 className="fw-bold mb-4 text-center">About Us</h2>
            <p className="lead text-muted">
              Designed with React, this platform allows travellers to explore extraordinary global locations and plan memorable journeys effortlessly.
            </p>
            <h5 className="fw-bold mt-4 mb-3">Core Objectives:</h5>
            <ul className="list-group list-group-flush mb-4">
              <li className="list-group-item bg-transparent px-0 py-2">
                • Highlight premier holiday spots alongside current pricing and user reviews.
              </li>
              <li className="list-group-item bg-transparent px-0 py-2">
                • Provide seamless tools for instant title lookups and rating-based filtering.
              </li>
              <li className="list-group-item bg-transparent px-0 py-2">
                • Deliver essential flight insights, including carrier options, travel times, and optimal visiting periods.
              </li>
              <li className="list-group-item bg-transparent px-0 py-2">
                • Enable users to enrich the catalog by submitting new custom travel entries.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
