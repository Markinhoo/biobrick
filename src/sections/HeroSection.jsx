import { useEffect, useState } from 'react'

const desktopSlides = [
  { id: 'construccion', image: '/images/carousel/01-construccion.webp', label: 'Construcción e infraestructura' },
  { id: 'limpieza', image: '/images/carousel/02-limpieza.webp', label: 'Limpieza especializada' },
  { id: 'mantenimiento', image: '/images/carousel/03-mantenimiento.webp', label: 'Mantenimiento integral' },
  { id: 'software', image: '/images/carousel/04-software.webp', label: 'Ingeniería de software' },
  { id: 'automatizacion', image: '/images/carousel/05-automatizacion.webp', label: 'Automatización' },
  { id: 'senalamiento', image: '/images/carousel/06-senalamiento.webp', label: 'Señalamiento vial' },
]

const mobileSlides = [
  { id: 'construccion', image: '/images/carousel-mobile/01-construccion.jpg', label: 'Supervisión de obra' },
  { id: 'limpieza', image: '/images/carousel-mobile/02-limpieza.jpg', label: 'Limpieza corporativa' },
  { id: 'mantenimiento', image: '/images/carousel-mobile/03-mantenimiento.jpg', label: 'Mantenimiento industrial' },
  { id: 'software', image: '/images/carousel-mobile/04-software.jpg', label: 'Desarrollo de software' },
  { id: 'automatizacion', image: '/images/carousel-mobile/05-automatizacion.jpg', label: 'Sistemas de seguridad' },
  { id: 'senalamiento', image: '/images/carousel-mobile/06-senalamiento.jpg', label: 'Señalamiento vial' },
  { id: 'capacitacion', image: '/images/carousel-mobile/07-capacitacion.jpg', label: 'Capacitación técnica' },
  { id: 'inspeccion', image: '/images/carousel-mobile/08-inspeccion.jpg', label: 'Inspección de almacén' },
  { id: 'logistica', image: '/images/carousel-mobile/09-logistica.jpg', label: 'Logística industrial' },
  { id: 'materiales', image: '/images/carousel-mobile/10-materiales.jpg', label: 'Materiales de construcción' },
]

export default function HeroSection() {
  const [active, setActive] = useState(0)
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width:700px)').matches)
  const slides = isMobile ? mobileSlides : desktopSlides

  useEffect(() => {
    const query = window.matchMedia('(max-width:700px)')
    const update = () => {
      setIsMobile(query.matches)
      setActive(0)
    }
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => setActive(index => (index + 1) % slides.length), 6500)
    return () => window.clearInterval(timer)
  }, [slides.length])

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-slides" aria-hidden="true">
        {slides.map((slide, index) => (
          <div className={['hero-slide', 'hero-slide--' + slide.id, index === active ? 'is-active' : ''].filter(Boolean).join(' ')} key={slide.id}>
            <img src={slide.image} alt="" loading={index === 0 ? 'eager' : 'lazy'} />
          </div>
        ))}
      </div>
      <div className="hero-grid" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> INGENIERÍA Y SERVICIOS ESPECIALIZADOS</div>
          <h1 id="hero-title">Construyendo <em>el futuro.</em></h1>
          <p>Infraestructura, mantenimiento y tecnología para llevar cada proyecto de la idea a la ejecución.</p>
          <div className="hero-location"><span className="location-dot" /> Durango, México <span className="hero-separator" /> Atención a empresas, instituciones y particulares</div>
        </div>
      </div>
      <div className="hero-side-note">BIOBRICK / SOLUCIONES INTEGRALES</div>
      <div className="hero-carousel-progress" aria-label="Imagen de fondo">
        {slides.map((slide, index) => (
          <button key={slide.id} type="button" className={index === active ? 'is-active' : ''} aria-label={'Mostrar ' + slide.label} aria-current={index === active ? 'true' : undefined} onClick={() => setActive(index)} />
        ))}
      </div>
    </section>
  )
}
