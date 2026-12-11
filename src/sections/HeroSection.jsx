import { useEffect, useState } from 'react'

const slides = [
  { id: 'construccion', image: '/images/carousel/01-construccion.webp', label: 'Construcción e infraestructura' },
  { id: 'limpieza', image: '/images/carousel/02-limpieza.webp', label: 'Limpieza especializada' },
  { id: 'mantenimiento', image: '/images/carousel/03-mantenimiento.webp', label: 'Mantenimiento integral' },
  { id: 'software', image: '/images/carousel/04-software.webp', label: 'Ingeniería de software' },
  { id: 'automatizacion', image: '/images/carousel/05-automatizacion.webp', label: 'Automatización' },
  { id: 'senalamiento', image: '/images/carousel/06-senalamiento.webp', label: 'Señalamiento vial' },
]

export default function HeroSection() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => setActive(index => (index + 1) % slides.length), 6500)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-slides" aria-hidden="true">
        {slides.map((slide, index) => (
          <div className={['hero-slide', 'hero-slide--' + slide.id, index === active ? 'is-active' : ''].filter(Boolean).join(' ')} key={slide.id}>
            <img src={slide.image} alt="" loading="eager" />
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
