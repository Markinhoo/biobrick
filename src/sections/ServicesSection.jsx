import { useState } from 'react'
import ServiceCard from '../components/ServiceCard.jsx'
import { services, filters } from '../data/services.js'

export default function ServicesSection() {
  const [filter, setFilter] = useState('Todos')
  const visibleServices = filter === 'Todos' ? services : services.filter((service) => service.category === filter)

  return (
<section className="services section" id="servicios" aria-labelledby="services-title">
          <div className="container">
            <div className="section-heading">
              <div><p className="section-kicker">LO QUE HACEMOS</p><h2 id="services-title">Soluciones que <span>se conectan.</span></h2></div>
              <p>Un portafolio multidisciplinario para responder a las necesidades de cada proyecto.</p>
            </div>
            <div className="filter-list" role="group" aria-label="Filtrar servicios">
              {filters.map((item) => <button key={item} type="button" className={filter === item ? 'filter active' : 'filter'} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
            </div>
            <div className="service-grid">
              {visibleServices.map((service) => (
                <ServiceCard key={service.title} service={service} />
              ))}
            </div>
            <p className="service-disclaimer">Los alcances se definen mediante evaluación técnica, disponibilidad y requisitos aplicables.</p>
          </div>
        </section>
  )
}
