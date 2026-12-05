import { FiLinkedin } from 'react-icons/fi'
import { testimonials } from '../data/content'
import './Testimonials.css'

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials" data-reveal>
      <div className="section-head">
        <p className="eyebrow">Testimonials</p>
        <h2>What colleagues say.</h2>
      </div>

      <div className="testimonials__grid">
        {testimonials.map((t) => (
          <figure key={t.name} className="testimonials__card" data-reveal-item data-tilt>
            <FiLinkedin className="testimonials__badge" />
            <blockquote>“{t.quote}”</blockquote>
            <figcaption>
              <span className="testimonials__name">{t.name}</span>
              <span className="testimonials__title">{t.title}</span>
              <span className="testimonials__relationship">{t.relationship}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
