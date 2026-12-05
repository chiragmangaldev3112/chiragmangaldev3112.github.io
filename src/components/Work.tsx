import { FiArrowUpRight, FiLock } from 'react-icons/fi'
import { projects } from '../data/content'
import './Work.css'

export default function Work() {
  return (
    <section id="work" className="work" data-reveal>
      <div className="section-head">
        <p className="eyebrow">Work</p>
        <h2>Selected projects.</h2>
      </div>

      <div className="work__grid">
        {projects.map((project) => (
          <article key={project.title} className="work__card" data-reveal-item data-tilt>
            {project.icons && (
              <div className="work__icons">
                {project.icons.map((src, i) => (
                  <img key={i} src={src} alt="" className="work__icon" />
                ))}
              </div>
            )}
            <div className="work__card-head">
              <h3>{project.title}</h3>
              {!project.links && project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.title}`}
                  className="work__link"
                >
                  <FiArrowUpRight />
                </a>
              )}
              {!project.links && !project.link && project.private && (
                <span className="work__link work__link--locked" aria-hidden="true">
                  <FiLock />
                </span>
              )}
            </div>
            <p className="work__desc">{project.description}</p>
            <div className="work__tags">
              {project.tags.map((tag) => (
                <span key={tag} className="work__tag">
                  {tag}
                </span>
              ))}
            </div>
            {project.links && (
              <div className="work__store-links">
                {project.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="work__store-link">
                    {l.label} <FiArrowUpRight />
                  </a>
                ))}
              </div>
            )}
            {project.note && <p className="work__note">{project.note}</p>}
          </article>
        ))}
      </div>
    </section>
  )
}
