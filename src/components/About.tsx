import { about } from '../data/content'
import './About.css'

export default function About() {
  return (
    <section id="about" className="about" data-reveal>
      <div className="section-head">
        <p className="eyebrow">About</p>
        <h2>Mobile apps, AI automation, and everything between.</h2>
      </div>

      <div className="about__body">
        {about.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </section>
  )
}
