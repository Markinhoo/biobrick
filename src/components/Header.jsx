export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#inicio" aria-label="BIOBRICK, ir al inicio">
          <img src="/images/logo.png" alt="BIOBRICK" />
        </a>
        <nav className="site-nav" id="site-nav" aria-label="Navegación principal">
          <a href="#nosotros">Nosotros</a>
          <a href="#servicios">Servicios</a>
          <a href="#metodo">Cómo trabajamos</a>
          <a className="nav-contact" href="#contacto">Hablemos de tu proyecto</a>
        </nav>
      </div>
    </header>
  )
}
