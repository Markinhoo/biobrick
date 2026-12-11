import Header from './components/Header.jsx'
import FloatingActions from './components/FloatingActions.jsx'
import MobileNav from './components/MobileNav.jsx'
import Footer from './components/Footer.jsx'
import HeroSection from './sections/HeroSection.jsx'
import AboutSection from './sections/AboutSection.jsx'
import ServicesSection from './sections/ServicesSection.jsx'
import MethodSection from './sections/MethodSection.jsx'
import ValuesSection from './sections/ValuesSection.jsx'
import ContactSection from './sections/ContactSection.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <MethodSection />
        <ValuesSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActions />
      <MobileNav />
    </>
  )
}
