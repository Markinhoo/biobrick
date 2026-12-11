export default function AboutSection() {
  return (
<section className="intro section" id="nosotros" aria-labelledby="intro-title">
          <div className="container intro-grid">
            <div>
              <p className="section-kicker">QUIÉNES SOMOS</p>
              <h2 id="intro-title">Una visión integral para <span>cada reto.</span></h2>
            </div>
            <div className="intro-body">
              <p>BIOBRICK, S.A. de C.V. es una empresa mexicana constituida en 2019. Desarrollamos propuestas adaptadas a las necesidades de instituciones públicas, empresas y particulares.</p>
              <p>Conectamos infraestructura, operación y tecnología con una misma forma de trabajar: entender el desafío, plantear una solución viable y ejecutar con responsabilidad.</p>
              <a className="text-link" href="#metodo">Conoce nuestra forma de trabajar <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="container intro-stat-row" aria-label="Áreas de enfoque">
            <span>Infraestructura</span><span>Mantenimiento</span><span>Tecnología</span><span>Servicios especializados</span>
          </div>
        </section>
  )
}
