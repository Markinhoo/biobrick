import { useEffect, useRef, useState } from 'react'
import ServiceCard from '../components/ServiceCard.jsx'
import { services, filters } from '../data/services.js'

export default function ServicesSection() {
  const [category, setCategory] = useState(filters[0])
  const [slide, setSlide] = useState(0)
  const dragStart = useRef(null)
  const tabList = useRef(null)
  const mounted = useRef(false)
  const visibleServices = services.filter((service) => service.category === category)
  const currentService = visibleServices[slide]

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }
    const selected = tabList.current?.querySelector('[aria-selected="true"]')
    const list = tabList.current
    if (!selected || !list) return
    const selectedRect = selected.getBoundingClientRect()
    const listRect = list.getBoundingClientRect()
    list.scrollTo({
      left: list.scrollLeft + selectedRect.left - listRect.left - (listRect.width - selectedRect.width) / 2,
      behavior: 'smooth',
    })
  }, [category])

  const selectCategory = (nextCategory) => {
    setCategory(nextCategory)
    setSlide(0)
  }

  const moveSlide = (direction) => {
    const nextSlide = slide + direction
    if (nextSlide >= 0 && nextSlide < visibleServices.length) {
      setSlide(nextSlide)
      return
    }
    const nextCategory = filters[(filters.indexOf(category) + direction + filters.length) % filters.length]
    const nextServices = services.filter((service) => service.category === nextCategory)
    setCategory(nextCategory)
    setSlide(direction > 0 ? 0 : nextServices.length - 1)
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

  const handlePointerEnd = (event) => {
    if (!dragStart.current) return
    const distanceX = event.clientX - dragStart.current.x
    const distanceY = event.clientY - dragStart.current.y
    dragStart.current = null
    if (Math.abs(distanceX) > 50 && Math.abs(distanceX) > Math.abs(distanceY)) {
      moveSlide(distanceX < 0 ? 1 : -1)
    }
  }

  return (
    <section className="services section" id="servicios" aria-labelledby="services-title">
      <div className="container">
        <div className="section-heading">
          <div><p className="section-kicker">LO QUE HACEMOS</p><h2 id="services-title">Soluciones que <span>se conectan.</span></h2></div>
          <p>Un portafolio multidisciplinario para responder a las necesidades de cada proyecto.</p>
        </div>
        <div className="filter-list" role="tablist" aria-label="Áreas de trabajo" ref={tabList}>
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
          onPointerDown={(event) => { dragStart.current = { x: event.clientX, y: event.clientY } }}
          onPointerUp={handlePointerEnd}
          onPointerCancel={() => { dragStart.current = null }}
        >
          <div className="service-grid" key={currentService.title}>
            <ServiceCard service={currentService} />
          </div>
          <div className="service-carousel-controls" aria-label={`Servicio ${slide + 1} de ${visibleServices.length} en ${category}`}>
            <span className="service-carousel-count">{slide + 1} / {visibleServices.length}</span>
            <div className="service-carousel-dots">
              {visibleServices.map((service, index) => (
                <button
                  key={service.title}
                  type="button"
                  className={index === slide ? 'is-active' : ''}
                  aria-label={`Mostrar ${service.title}`}
                  aria-current={index === slide ? 'true' : undefined}
                  onClick={() => setSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
        <p className="service-disclaimer">Los alcances se definen mediante evaluación técnica, disponibilidad y requisitos aplicables.</p>
      </div>
    </section>
  )
}
