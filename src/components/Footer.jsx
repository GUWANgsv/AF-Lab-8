import React from 'react'

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} My Company. All rights reserved.</p>
      <p>
        <a href="#">Twitter</a> | <a href="#">LinkedIn</a> | <a href="#">GitHub</a>
      </p>
    </footer>
  )
}
