import { useEffect, useRef } from 'react'
import { FiArrowDown } from 'react-icons/fi'
import gsap from 'gsap'
import { profile, stats } from '../data/content'
import './Hero.css'

function AnimatedStat({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const match = value.match(/^(\d+)(.*)$/)
    if (!match) {
      el.textContent = value
      return
    }
    const [, digits, suffix] = match
    const target = Number(digits)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = value
      return
    }

    const counter = { n: 0 }
    const tween = gsap.to(counter, {
      n: target,
      duration: 1.6,
      ease: 'power2.out',
      delay: 0.3,
      onUpdate: () => {
        el.textContent = `${Math.round(counter.n)}${suffix}`
      },
    })

    return () => {
      tween.kill()
    }
  }, [value])

  return <span ref={ref} className="hero__stat-value">0</span>
}

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__content">
        <p className="eyebrow">Available for new projects</p>
        <h1>
          Hi, I&apos;m {profile.name.split(' ')[0]}
          <br />
          <span className="hero__gradient-text">{profile.headline}</span>
        </h1>
        <p className="hero__tagline">{profile.tagline}</p>
        <div className="hero__cta">
          <a href="#work" className="btn btn--primary" data-magnetic data-disperse>
            View my work
          </a>
          <a href="#contact" className="btn btn--ghost" data-magnetic>
            Get in touch
          </a>
        </div>

        <div className="hero__stats">
          {stats.map((stat) => (
            <div key={stat.label} className="hero__stat">
              <AnimatedStat value={stat.value} />
              <span className="hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to About">
        <span>Scroll to enter</span>
        <i />
        <FiArrowDown />
      </a>
    </section>
  )
}
