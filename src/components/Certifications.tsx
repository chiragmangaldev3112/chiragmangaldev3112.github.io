import { FiAward, FiExternalLink } from 'react-icons/fi'
import { certifications } from '../data/content'
import './Certifications.css'

export default function Certifications() {
  return (
    <section id="certifications" className="certs" data-reveal>
      <div className="section-head">
        <p className="eyebrow">Certifications</p>
        <h2>Licenses & credentials.</h2>
      </div>

      <div className="certs__grid">
        {certifications.map((cert) => (
          <article key={cert.name} className="certs__card" data-reveal-item data-tilt>
            <FiAward className="certs__icon" />
            <h3>{cert.name}</h3>
            <p className="certs__issuer">
              {cert.issuer} · {cert.issued}
            </p>
            {cert.skills && (
              <div className="certs__tags">
                {cert.skills.map((skill) => (
                  <span key={skill} className="certs__tag">
                    {skill}
                  </span>
                ))}
              </div>
            )}
            {cert.credentialUrl && (
              <a href={cert.credentialUrl} target="_blank" rel="noreferrer" className="certs__link">
                Show credential <FiExternalLink />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
