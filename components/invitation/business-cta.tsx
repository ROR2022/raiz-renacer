import { ArrowUpRight } from "lucide-react"
import { businessWhatsappUrl } from "./invitation-data"

export function BusinessCta() {
  return (
    <section className="business-cta section-pad">
      <div className="business-cta-inner">
        <span className="eyebrow">¿Tienes un evento especial?</span>
        <h2>Creamos experiencias<br /><em>que dejan huella.</em></h2>
        <p>Diseñamos invitaciones digitales inmersivas, modernas y personalizadas para que tus invitados vivan algo inolvidable desde el primer momento.</p>
        <a className="gold-button" href={businessWhatsappUrl} target="_blank" rel="noreferrer">Crear mi experiencia digital <ArrowUpRight size={15} /></a>
      </div>
    </section>
  )
}
