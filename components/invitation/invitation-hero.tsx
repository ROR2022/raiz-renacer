import Image from "next/image"
import { ArrowDown } from "lucide-react"

export function InvitationHero({ eventName, eventSubtitle, eventLocation, eventDate, imageUrl }: {
  eventName: string
  eventSubtitle: string
  eventLocation: string
  eventDate: string
  imageUrl: string
}) {
  const date = new Date(eventDate)
  const formattedDate = Number.isNaN(date.getTime())
    ? eventDate
    : new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Mexico_City" }).format(date)

  return (
    <section className="hero" id="inicio">
      <Image src={imageUrl} alt="Experiencia gastronómica de Raíz y Renacer" fill priority className="hero-image" sizes="100vw" />
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="eyebrow hero-date">{formattedDate.toUpperCase()} <i>·</i> {eventLocation.replace("Ubicación secreta · ", "")}</span>
        <h1>{eventName}<span className="hero-period">.</span></h1>
        <p className="hero-subtitle">{eventSubtitle}</p>
        <div className="hero-rule" />
        <p className="hero-caption">Cena de cuatro tiempos <span>·</span> Ritual de cierre</p>
        <a href="#bienvenida" className="scroll-link">Descubre la experiencia <ArrowDown size={15} /></a>
      </div>
      <span className="hero-index">01 — 06</span>
    </section>
  )
}
