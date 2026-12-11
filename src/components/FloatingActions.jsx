import BrandArrow from './BrandArrow.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'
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
      const active = !mobile && Boolean(rect && rect.top < window.innerHeight - 20 && rect.bottom > (mobile ? 72 : 86) + 20)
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
        <WhatsAppIcon />
      </a>
    </>
  )
}
