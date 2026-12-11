import { useEffect, useState } from 'react'
import { whatsappUrl } from '../data/contact.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

const links = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'metodo', label: 'Método' },
  { id: 'contacto', label: 'Contacto' },
]

function NavIcon({ id }) {
  const common = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

  if (id === 'inicio') return <svg {...common}><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10Z" /><path d="M9 21v-7h6v7" /></svg>
  if (id === 'nosotros') return <svg {...common}><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2H3ZM17 5a3 3 0 0 1 0 6m1 3a5 5 0 0 1 3 4v2h-3" /></svg>
  if (id === 'servicios') return <svg {...common}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
  if (id === 'metodo') return <svg {...common}><circle cx="5" cy="5" r="2" /><circle cx="19" cy="12" r="2" /><circle cx="5" cy="19" r="2" /><path d="M7 5h6a6 6 0 0 1 6 5M17 13a6 6 0 0 1-6 6H7" /></svg>
  return <svg {...common}><path d="M20 11.5a8.5 8.5 0 0 1-8.5 8.5 8.7 8.7 0 0 1-4-.9L3 21l1.9-4.5A8.5 8.5 0 1 1 20 11.5Z" /><path d="M8 10h8M8 14h5" /></svg>
}

export default function MobileNav() {
  const [active, setActive] = useState('inicio')

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const marker = window.innerHeight * 0.45
      const sections = document.querySelectorAll('main > section')
      let current = 'inicio'
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= marker) {
          current = section.id || (section.classList.contains('values') ? 'metodo' : current)
        }
      }
      setActive(current)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <nav className="mobile-nav" aria-label="Navegación móvil">
      {links.map(({ id, label }) => (
        <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''} aria-current={active === id ? 'location' : undefined}>
          <span className="mobile-nav-icon"><NavIcon id={id} /></span>
          <span className="mobile-nav-label">{label}</span>
        </a>
      ))}
      <a className="mobile-nav-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Pedir información por WhatsApp">
        <span className="mobile-nav-icon"><WhatsAppIcon /></span>
        <span className="mobile-nav-label">WhatsApp</span>
      </a>
    </nav>
  )
}
