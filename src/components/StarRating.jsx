import React from 'react'

function StarRating({ rating = 0, onChange }) {
  const stars = [1, 2, 3, 4, 5]

  return (
    <span className="d-inline-flex align-items-center">
      {stars.map((star) => (
        <span
          key={star}
          onClick={() => onChange && onChange(star)}
          style={{
            cursor: onChange ? 'pointer' : 'default',
            color: star <= rating ? '#ffc107' : '#e4e5e9',
            fontSize: '1.25rem',
            userSelect: 'none',
            marginRight: '2px'
          }}
        >
          ★
        </span>
      ))}
      <span className="ms-2 fw-semibold text-muted small">
        ({rating}/5)
      </span>
    </span>
  )
}

export default StarRating
