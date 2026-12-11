import { whatsappUrl } from '../data/contact.js'

export default function ContactSection() {
  return (
<section className="contact section" id="contacto" aria-labelledby="contact-title">
          <div className="container contact-grid"><div><p className="section-kicker">CONTACTO</p><h2 id="contact-title">Hablemos de tu <span>proyecto.</span></h2><p>Cuéntanos qué necesitas. Podemos explorar juntos la solución adecuada para tu proyecto.</p><a id="quote-whatsapp" className="button button-dark quote-cta" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Solicitar cotización por WhatsApp</a></div><div className="contact-details"><div><span>UBICACIÓN</span><strong>Durango, Durango, México</strong></div><div><span>TELÉFONO</span><a href="tel:+526741099576">674 109 9576</a></div><div><span>CORREO</span><a href="mailto:Biobricksadecv@outlook.com">Biobricksadecv@outlook.com</a></div></div></div>
        </section>
  )
}
