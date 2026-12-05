import { profile } from '../data/content'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <p>
        © {year} {profile.name}. Built with React, Three.js & GSAP.
      </p>
    </footer>
  )
}
