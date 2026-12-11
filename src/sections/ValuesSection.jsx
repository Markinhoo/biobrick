const values = [
  { title: 'Calidad', detail: 'Cuidado en la ejecución', icon: 'quality' },
  { title: 'Responsabilidad', detail: 'Cumplimiento de compromisos', icon: 'responsibility' },
  { title: 'Honestidad', detail: 'Transparencia comercial', icon: 'honesty' },
  { title: 'Innovación', detail: 'Mejora de procesos', icon: 'innovation' },
  { title: 'Seguridad', detail: 'Prevención de riesgos', icon: 'safety' },
  { title: 'Sustentabilidad', detail: 'Uso responsable de recursos', icon: 'sustainability' },
]

function ValueIcon({ type }) {
  const paths = {
    quality: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.6 2.6L16.5 9" /></>,
    responsibility: <><path d="M12 2 4.5 5v6.1c0 5 3.2 8.9 7.5 10.9 4.3-2 7.5-5.9 7.5-10.9V5L12 2Z" /><path d="m9 11.8 2 2 4-4" /></>,
    honesty: <><path d="M12 3v17M5 7h14M5 7l-3 6h6L5 7Zm14 0-3 6h6l-3-6ZM7 20h10" /></>,
    innovation: <><path d="M9 18h6m-5 3h4m-2-19a7 7 0 0 0-4 12.7c1.1.8 1.6 1.8 1.8 3.3h4.4c.2-1.5.7-2.5 1.8-3.3A7 7 0 0 0 12 2Z" /></>,
    safety: <><path d="M4 15v-3a8 8 0 0 1 16 0v3M2 16h20v3H2v-3ZM9 4v7m6-7v7" /></>,
    sustainability: <><path d="M20 4C11 4 5 7 5 14a6 6 0 0 0 6 6c7 0 9-7 9-16Z" /><path d="M4 21c3-6 7-9 12-12" /></>,
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type]}</svg>
}

export default function ValuesSection() {
  return (
    <section className="values section" aria-labelledby="values-title">
      <div className="container values-grid">
        <div>
          <p className="section-kicker">LO QUE NOS MUEVE</p>
          <h2 id="values-title">Compromiso en <span>cada detalle.</span></h2>
        </div>
        <ul className="values-list">
          {values.map(({ title, detail, icon }) => (
            <li key={title} className="value-item">
              <span className="value-icon"><ValueIcon type={icon} /></span>
              <span><strong>{title}</strong><small>{detail}</small></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
