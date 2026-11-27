import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import type { InvitationSectionContent } from "@/lib/events/invitation-content"

const itinerary = [
  ["Bienvenida", "Panorama a las montañas, acomodo de personas en las mesas y presentación de los colaboradores."],
  ["Umbral", "Breve meditación para la conexión interior, guiada por Alejandra Pavón."],
  ["Raíz", "Honrar lo vivido a través de la introspección, la gratitud y el primer tiempo de maridaje."],
  ["Liberación", "Soltar y despedir aquellas cargas, creencias y emociones que ya no deseamos sostener."],
  ["Apertura", "Abrirnos a nuevas posibilidades, disfrutar y recibir con intención."],
  ["Renacer", "Volver a saborear la vida y reconocer la oportunidad de disfrutarla."],
  ["Cierre de ceremonia", "Cierre de la experiencia holística, terapéutica y sensorial."],
] as const

export function ItinerarySection({ content, imageUrl }: { content: InvitationSectionContent; imageUrl: string }) {
  return (
    <section className="itinerary-section section-pad" id="itinerario">
      <div className="section-kicker"><span>04</span><span>{content.subtitle.toUpperCase()}</span></div>
      <div className="itinerary-heading">
        <div>
          <span className="eyebrow">EL VIAJE DE LA NOCHE</span>
          <h2>{content.title}</h2>
        </div>
        <p>{content.body}</p>
      </div>
      <div className="itinerary-grid">
        <ol className="itinerary-list">
          {itinerary.map(([title, description], index) => (
            <li key={title}>
              <span className="itinerary-index">0{index + 1}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ol>
        <a className="itinerary-poster" href={imageUrl} target="_blank" rel="noreferrer" aria-label="Abrir itinerario ceremonial completo">
          <Image src={imageUrl} alt="Itinerario ceremonial de Raíz y Renacer" fill sizes="(max-width: 800px) 100vw, 42vw" />
          <span>Ver itinerario completo <ArrowUpRight size={14} /></span>
        </a>
      </div>
    </section>
  )
}
