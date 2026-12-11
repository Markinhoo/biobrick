export default function ServiceCard({ service }) {
  return (
<article className="service-card">
                  <div className="service-image-wrap"><img src={`/images/${service.image}.jpg`} alt="" loading="lazy" /></div>
                  <div className="service-content"><span className="service-category">{service.category}</span><h3>{service.title}</h3><p>{service.text}</p><div className="service-detail">{service.detail}</div></div>
                </article>
  )
}
