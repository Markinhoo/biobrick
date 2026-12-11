import { useRef, useState } from 'react'
import ServiceCard from '../components/ServiceCard.jsx'
import { services, filters } from '../data/services.js'

export default function ServicesSection() {
  const [category, setCategory] = useState(filters[0])
  const [slide, setSlide] = useState(0)
  const touchStart = useRef(null)
  const visibleServices = services.filter((service) => service.category === category)
  const currentService = visibleServices[slide]

  const selectCategory = (nextCategory) => {
    setCategory(nextCategory)
    setSlide(0)
  }

  const moveSlide = (direction) => {
    setSlide((current) => (current + direction + visibleServices.length) % visibleServices.length)
  }

  const handleTabKeyDown = (event, index) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const nextIndex = event.key === 'Home' ? 0
      : event.key === 'End' ? filters.length - 1
        : (index + (event.key === 'ArrowRight' ? 1 : -1) + filters.length) % filters.length
    selectCategory(filters[nextIndex])
    event.currentTarget.parentElement.children[nextIndex].focus()
  }

  const handleTouchEnd = (event) => {
    if (touchStart.current === null) return
    const distance = event.changedTouches[0].clientX - touchStart.current
    touchStart.current = null
    if (Math.abs(distance) > 50) moveSlide(distance < 0 ? 1 : -1)
  }

  return (
    <section className="services section" id="servicios" aria-labelledby="services-title">
      <div className="container">
        <div className="section-heading">
          <div><p className="section-kicker">LO QUE HACEMOS</p><h2 id="services-title">Soluciones que <span>se conectan.</span></h2></div>
          <p>Un portafolio multidisciplinario para responder a las necesidades de cada proyecto.</p>
        </div>
        <div className="filter-list" role="tablist" aria-label="Áreas de trabajo">
          {filters.map((item, index) => (
            <button
              key={item}
              id={`service-tab-${index}`}
              type="button"
              role="tab"
              className={category === item ? 'filter active' : 'filter'}
              aria-selected={category === item}
              aria-controls="service-panel"
              tabIndex={category === item ? 0 : -1}
              onClick={() => selectCategory(item)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {item}
            </button>
          ))}
        </div>
        <div
          id="service-panel"
          className="service-carousel"
          role="tabpanel"
          aria-labelledby={`service-tab-${filters.indexOf(category)}`}
          onTouchStart={(event) => { touchStart.current = event.touches[0].clientX }}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => { touchStart.current = null }}
        >
          <div className="service-grid" key={currentService.title}>
            <ServiceCard service={currentService} />
          </div>
          <div className="service-carousel-controls" aria-label="Navegar servicios">
            <span className="service-carousel-count">{slide + 1} / {visibleServices.length}</span>
            <div className="service-carousel-actions">
              <button type="button" aria-label="Servicio anterior" onClick={() => moveSlide(-1)}><span aria-hidden="true">←</span></button>
              <button type="button" aria-label="Servicio siguiente" onClick={() => moveSlide(1)}><span aria-hidden="true">→</span></button>
            </div>
          </div>
        </div>
        <p className="service-disclaimer">Los alcances se definen mediante evaluación técnica, disponibilidad y requisitos aplicables.</p>
      </div>
    </section>
  )
}
