import type { InvitationGuest } from "./invitation-types"

export function GuestGreeting({ guest }: { guest: InvitationGuest | null }) {
  if (!guest) {
    return (
      <div className="guest-greeting">
        <span className="eyebrow">Una pausa para volver a sentir</span>
        <p>Un encuentro íntimo para cerrar el año con intención.</p>
      </div>
    )
  }

  return (
    <div className="guest-greeting">
      <span className="eyebrow">Una invitación para ti</span>
      <p>{guest.full_name.split(" ")[0]}, esta experiencia fue creada para ti.</p>
      <span className="guest-meta">
        Tu pase contempla {guest.allowed_companions + 1} {guest.allowed_companions === 0 ? "persona" : "personas"} ·{" "}
        {guest.status === "confirmed" ? "Asistencia confirmada" : "Confirma tu lugar"}
      </span>
      {guest.personal_message && <blockquote>“{guest.personal_message}”</blockquote>}
    </div>
  )
}
