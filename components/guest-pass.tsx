import Link from "next/link"
import type { Guest } from "@/lib/guests"
import type { PublicPassRecord } from "@/lib/events/types"
import type { PublicEvent } from "@/lib/events/types"
import { getPublicLocationLabel } from "@/lib/events/location"
import { PassShareActions } from "./pass-share-actions"

export default function GuestPass({
  pass,
  qrDataUrl,
  passUrl,
  invitationUrl,
  fallbackGuest,
  event,
}: {
  pass: PublicPassRecord | null
  qrDataUrl?: string
  passUrl: string
  invitationUrl: string
  fallbackGuest: Guest | null
  event?: PublicEvent | null
}) {
  const guestName = pass?.full_name || fallbackGuest?.fullName
  const isAvailable = pass
    ? pass.pass_status === "active" && pass.reservation_status === "approved" && pass.access_status === "authorized" && (pass.guest_status === "confirmed" || pass.guest_status === "checked_in")
    : fallbackGuest?.status === "confirmed" || fallbackGuest?.status === "checked_in"

  const eventName = event?.event.name || "Raíz & Renacer"
  const eventDate = event?.event.event_date ? new Date(event.event.event_date).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" }) : "19 de diciembre de 2026"
  const eventLocation = getPublicLocationLabel(event?.event.location_label)
  const unavailableMessage = pass?.pass_status === "used" || fallbackGuest?.status === "checked_in"
    ? "Este pase ya fue utilizado."
    : pass?.pass_status === "revoked" || fallbackGuest?.status === "cancelled"
      ? "Esta invitación fue desactivada por el organizador."
      : "Tu asistencia fue registrada, pero el acceso aún está pendiente de autorización del organizador."
  return <main className="admin-login"><div className="pass-card">{guestName ? <>{isAvailable ? <><span className="eyebrow">MISTIK SOCIETY · INVITACIÓN PERSONAL</span>{qrDataUrl ? <img src={qrDataUrl} width={220} height={220} alt="Código QR del pase de acceso" style={{ display: "block", margin: "24px auto", background: "#fff", padding: 12 }} /> : <div className="fake-qr" aria-label="Código visual de pase digital"><i /></div>}{qrDataUrl && <PassShareActions qrDataUrl={qrDataUrl} passUrl={passUrl} guestName={guestName} />}<Link href={invitationUrl} className="admin-action" style={{ display: "inline-flex", marginTop: 12 }}>Ir a la invitación personalizada</Link><span className="eyebrow">{eventName}</span><h1 style={{ font: "400 35px var(--serif)", margin: "13px 0" }}>{guestName}</h1><span className={`status-badge status-${pass?.guest_status || fallbackGuest?.status}`}>{pass?.guest_status === "checked_in" || fallbackGuest?.status === "checked_in" ? "Ingresó" : "Confirmado"}</span><p>{eventDate}<br />{eventLocation}</p><p style={{ color: "#c79a5b" }}>{(pass?.allowed_companions ?? fallbackGuest?.allowedCompanions ?? 0) + 1} {(pass?.allowed_companions ?? fallbackGuest?.allowedCompanions ?? 0) === 0 ? "persona" : "personas"}</p><span className="guest-email">Presenta este pase al ingresar</span></> : <><span className="eyebrow">PASE NO DISPONIBLE</span><h1 style={{ font: "400 32px var(--serif)" }}>{unavailableMessage}</h1></>}</> : <><span className="eyebrow">PASE NO DISPONIBLE</span><h1 style={{ font: "400 32px var(--serif)" }}>No encontramos esta invitación.</h1></>}<Link href="/" style={{ display: "block", marginTop: 25, color: "#c79a5b", fontSize: 10 }}>{eventName} · 2026</Link></div></main>
}
