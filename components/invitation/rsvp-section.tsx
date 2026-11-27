import { ArrowUpRight, Check } from "lucide-react"
import type { PublicEvent } from "@/lib/events/types"
import type { InvitationGuest, RsvpState } from "./invitation-types"
import { getWhatsappUrl } from "./invitation-data"

export function RsvpSection({
  event,
  guest,
  rsvpState,
  rsvpError,
  rsvpConfirmed,
  reservationLink,
  whatsappPhone,
  onSubmit,
}: {
  event: PublicEvent | null
  guest: InvitationGuest | null
  rsvpState: RsvpState
  rsvpError: string
  rsvpConfirmed: boolean
  reservationLink: string | null
  whatsappPhone: string
  onSubmit: (formData: FormData) => Promise<void>
}) {
  const isLocationConfirmed = guest?.status === "confirmed" || (rsvpState === "success" && rsvpConfirmed)

  return (
    <section className="rsvp-section section-pad" id="confirmacion">
      <div className="rsvp-art" />
      <div className="rsvp-inner">
        <div className="section-kicker"><span>06</span><span>GUARDA TU LUGAR</span></div>
        <span className="eyebrow">Una mesa. Una noche. Un nuevo comienzo.</span>
        <h2>¿Te gustaría<br /><em>vivirlo?</em></h2>
        <p className="rsvp-note">Nos encantará compartir esta noche contigo.</p>
        {guest?.status === "confirmed" ? (
          <div className="form-message success"><Check />Tu asistencia está confirmada. Gracias por ser parte.</div>
        ) : rsvpState === "success" ? (
          <div className="form-message success">
            <Check />Tu solicitud quedó registrada. Te contactaremos para confirmar el pago.
            {reservationLink && <a href={reservationLink}>Ver mi invitación</a>}
          </div>
        ) : (
          <form action={onSubmit} className="rsvp-form">
            <div className="form-row">
              <label>Nombre<input name="name" required defaultValue={guest?.full_name || ""} placeholder="Tu nombre completo" /></label>
              <label>Teléfono o correo<input name="contact" required placeholder="¿Cómo te contactamos?" /></label>
            </div>
            <div className="form-row">
              <label>¿Asistirás?<select name="attending" defaultValue="yes"><option value="yes">Sí, ahí estaré</option><option value="no">Esta vez no podré</option></select></label>
              <label>Acompañantes<select name="companions" defaultValue="0">{Array.from({ length: (guest?.allowed_companions ?? 4) + 1 }, (_, index) => <option key={index} value={index}>{index}</option>)}</select></label>
            </div>
            <label>Restricciones alimentarias<input name="dietary" placeholder="Alergias o preferencias (opcional)" /></label>
            <label>Algo más que quieras compartir<textarea name="comments" rows={3} placeholder="Tu mensaje (opcional)" /></label>
            <button className="gold-button" disabled={rsvpState === "sending"}>{rsvpState === "sending" ? "Enviando…" : "Confirmar asistencia"}<ArrowUpRight size={15} /></button>
            {rsvpState === "error" && <p className="form-message error" role="alert">{rsvpError || "No pudimos guardar tu respuesta. Inténtalo nuevamente."}</p>}
          </form>
        )}
        <div className="rsvp-links">
          {whatsappPhone && <a href={getWhatsappUrl(whatsappPhone)} target="_blank" rel="noreferrer">Escribir por WhatsApp <ArrowUpRight size={14} /></a>}
          {guest?.public_token && isLocationConfirmed && (
            <a href={event?.event.slug ? `/evento/${event.event.slug}/pase/${guest.public_token}` : `/pase/${guest.public_token}`}>Ver mi pase <ArrowUpRight size={14} /></a>
          )}
        </div>
      </div>
    </section>
  )
}
