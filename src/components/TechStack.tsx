import { techStack } from '../data/content'
import './TechStack.css'

export default function TechStack() {
  const chips = techStack.map((tech) => (
    <span key={tech} className="stack__chip">
      {tech}
    </span>
  ))

  return (
    <section id="stack" className="stack" data-reveal>
      <div className="section-head">
        <p className="eyebrow">Tech Stack</p>
        <h2>Tools I reach for.</h2>
      </div>

      <div className="stack__marquee">
        <div className="stack__track">
          {chips}
          {chips}
        </div>
      </div>
    </section>
  )
}
