import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollReveal() {
  useEffect(() => {
    const sections = gsap.utils.toArray<HTMLElement>('[data-reveal]')

    const triggers = sections.map((section) => {
      const items = Array.from(section.querySelectorAll<HTMLElement>('[data-reveal-item]'))
      const targets = items.length ? items : [section]

      return gsap.fromTo(
        targets,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: items.length ? 0.08 : 0,
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            once: true,
          },
        },
      )
    })

    return () => {
      triggers.forEach((t) => t.scrollTrigger?.kill())
    }
  }, [])
}
