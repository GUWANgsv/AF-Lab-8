import React from 'react'

export default function Testimonial({ quote, name, photo }) {
  return (
    <section className="testimonial">
      <img src={photo} alt={name} />
      <blockquote>{quote}</blockquote>
      <cite>{name}</cite>
    </section>
  )
}
