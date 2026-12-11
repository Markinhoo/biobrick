import BrandArrow from './BrandArrow.jsx'
import { useEffect, useState } from 'react'
import { whatsappUrl } from '../data/contact.js'

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false)
  const [dock, setDock] = useState(() => {
    const mobile = window.innerWidth <= 700
    const size = 48
    return { active: false, x: 0, y: 0, left: document.documentElement.clientWidth - (mobile ? 16 : 24) - size, top: window.innerHeight - (mobile ? 18 : 24) - size, size }
  })

  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const quote = document.getElementById('quote-whatsapp')
      const mobile = window.innerWidth <= 700
      const size = 48
      const right = mobile ? 16 : 24
      const bottom = mobile ? 18 : 24
      const left = document.documentElement.clientWidth - right - size
      const top = window.innerHeight - bottom - size
      const rect = quote?.getBoundingClientRect()
      const active = Boolean(rect && rect.top < window.innerHeight - 20 && rect.bottom > (mobile ? 72 : 86) + 20)
      const x = active ? rect.left + rect.width / 2 - (left + size / 2) : 0
      const y = active ? rect.top + rect.height / 2 - (top + size / 2) : 0
      setDock({ active, x, y, left, top, size })
      setShowTop(window.scrollY > 480)
      quote?.classList.toggle('is-merged', active)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure) }
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
      document.getElementById('quote-whatsapp')?.classList.remove('is-merged')
    }
  }, [])

  return (
    <>
      <button className={showTop ? 'back-to-top is-visible' : 'back-to-top'} type="button" aria-label="Volver al inicio" aria-hidden={!showTop} tabIndex={showTop ? 0 : -1} onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>
        <BrandArrow />
      </button>
      <a className={dock.active ? 'floating-whatsapp is-docked' : 'floating-whatsapp'} href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Solicitar información por WhatsApp" title="Escríbenos por WhatsApp" tabIndex={dock.active ? -1 : 0} style={{ left: dock.left, top: dock.top, width: dock.size, height: dock.size, '--dock-x': dock.x + 'px', '--dock-y': dock.y + 'px' }}>
        <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 2.7A13.2 13.2 0 0 0 4.7 22.8L3 29l6.4-1.7A13.3 13.3 0 1 0 16 2.7Zm0 23.9a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.8 1 1-3.7-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-8c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-2.6-1.6 9.8 9.8 0 0 1-1.8-2.2c-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.2c-.2-.5-.4-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.3 3.4 3 4.3 5.3 5.8c.7.5 1.3.7 1.7.9.7.2 1.3.2 1.8.1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.5Z" /></svg>
      </a>
    </>
  )
}
