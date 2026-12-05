import { experience } from '../data/content'
import './Career.css'

export default function Career() {
  return (
    <section id="experience" className="career" data-reveal>
      <div className="section-head">
        <p className="eyebrow">Experience</p>
        <h2>Where I&apos;ve been building.</h2>
      </div>

      <ol className="career__timeline">
        {experience.map((item) => (
          <li key={item.org} className="career__item" data-reveal-item>
            <div className="career__marker" />
            <div className="career__card" data-tilt>
              <span className="career__period">{item.period}</span>
              <h3>{item.role}</h3>
              <p className="career__org">
                {item.link ? (
                  <a href={item.link} target="_blank" rel="noreferrer">
                    {item.org}
                  </a>
                ) : (
                  item.org
                )}
              </p>
              <p className="career__desc">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
