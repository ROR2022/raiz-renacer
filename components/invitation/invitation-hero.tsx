import Image from "next/image"
import { ArrowDown } from "lucide-react"
import { eventImages } from "@/lib/images"

export function InvitationHero({ eventName, eventSubtitle, eventLocation }: {
  eventName: string
  eventSubtitle: string
  eventLocation: string
}) {
  return (
    <section className="hero" id="inicio">
      <Image src={eventImages.heroImage} alt="Mesa de cena iluminada por velas en un jardín de montaña" fill priority className="hero-image" sizes="100vw" />
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="eyebrow hero-date">19 DE DICIEMBRE DE 2026 <i>·</i> {eventLocation.replace("Ubicación secreta · ", "")}</span>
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
