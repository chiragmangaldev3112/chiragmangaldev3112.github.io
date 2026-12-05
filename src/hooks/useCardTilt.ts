import { useEffect } from 'react'

export function useCardTilt() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-tilt]'))
    const cleanups: Array<() => void> = []

    for (const card of cards) {
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return
        const rect = card.getBoundingClientRect()
        const x = ((e.clientX - rect.left) / rect.width) * 100
        const y = ((e.clientY - rect.top) / rect.height) * 100
        card.style.setProperty('--mx', `${x}%`)
        card.style.setProperty('--my', `${y}%`)
        card.style.setProperty('--rx', `${((y - 50) / 50) * -4}deg`)
        card.style.setProperty('--ry', `${((x - 50) / 50) * 4}deg`)
      }

      const onLeave = () => {
        card.style.setProperty('--rx', '0deg')
        card.style.setProperty('--ry', '0deg')
      }

      card.addEventListener('pointermove', onMove)
      card.addEventListener('pointerleave', onLeave)
      cleanups.push(() => {
        card.removeEventListener('pointermove', onMove)
        card.removeEventListener('pointerleave', onLeave)
      })
    }

    return () => cleanups.forEach((fn) => fn())
  }, [])
}
