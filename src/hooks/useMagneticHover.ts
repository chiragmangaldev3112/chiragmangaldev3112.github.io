import { useEffect } from 'react'

export function useMagneticHover() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'))
    const cleanups: Array<() => void> = []

    for (const el of els) {
      el.style.transition = 'transform 0.2s ease-out'

      const onMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect()
        const dx = e.clientX - (rect.left + rect.width / 2)
        const dy = e.clientY - (rect.top + rect.height / 2)
        const pull = 0.3
        el.style.transform = `translate(${dx * pull}px, ${dy * pull}px)`
      }

      const onLeave = () => {
        el.style.transform = ''
      }

      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
      cleanups.push(() => {
        el.removeEventListener('pointermove', onMove)
        el.removeEventListener('pointerleave', onLeave)
      })
    }

    return () => cleanups.forEach((fn) => fn())
  }, [])
}
