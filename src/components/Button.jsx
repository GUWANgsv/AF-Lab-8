import React from 'react'

export default function Button({ children, size = 'medium', variant = 'primary' }) {
  const className = `btn ${variant} ${size}`
  return (
    <button className={className}>
      {children}
    </button>
  )
}
