import { CalendarDays, Clock3, MapPin, UtensilsCrossed, ArrowUpRight } from "lucide-react"
import type { InvitationGuest } from "./invitation-types"
import { EventCountdown } from "./event-countdown"

export function EventDetails({
  eventLocation,
  eventDate,
  eventPrice,
  guest,
  locationRevealed,
  canRevealLocation,
  onRevealLocation,
}: {
  eventLocation: string
  eventDate: string
  eventPrice: string
  guest: InvitationGuest | null
  locationRevealed: boolean
  canRevealLocation: boolean
  onRevealLocation: () => void
}) {
  return (
    <section className="event-details section-pad" id="detalles">
      <div className="section-kicker"><span>02</span><span>EL ENCUENTRO</span></div>
      <div className="details-heading">
        <h2>Una noche para<br /><em>volver al origen.</em></h2>
        <p>Un espacio íntimo donde la naturaleza, el fuego y la mesa se encuentran.</p>
      </div>
      <div className="details-grid">
        <article><CalendarDays /><span>FECHA</span><strong>19 de diciembre<br />de 2026</strong></article>
        <article>
          <MapPin />
          <span>DESTINO</span>
          <strong>{locationRevealed ? eventLocation.replace("Ubicación secreta · ", "") : "Ubicación secreta"}</strong>
          {!locationRevealed && (
            <button disabled={!canRevealLocation} onClick={onRevealLocation} aria-describedby="location-privacy">
              Revelar ubicación <ArrowUpRight size={13} />
            </button>
          )}
          {!locationRevealed && !canRevealLocation && (
            <span id="location-privacy" className="sr-only">Confirma tu asistencia para revelar la ubicación.</span>
          )}
        </article>
        <article><UtensilsCrossed /><span>LA EXPERIENCIA</span><strong>Cena de cuatro tiempos</strong></article>
        <article><Clock3 /><span>EL RITUAL</span><strong>Ritual de cierre</strong></article>
      </div>
      <div className="details-bottom">
        <span>{eventPrice} <small>por persona</small></span>
        <span>Cupo limitado · Reserva necesaria</span>
      </div>
      <div className="countdown-wrap">
        <span className="eyebrow">La noche que nos reúne</span>
        <EventCountdown targetDate={eventDate} />
      </div>
    </section>
  )
}
