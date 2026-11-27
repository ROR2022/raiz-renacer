import { ArrowUpRight } from "lucide-react"
import type { InvitationGuest } from "./invitation-types"

export function InvitationIntro({
  guest,
  opening,
  onOpen,
}: {
  guest: InvitationGuest | null
  opening: boolean
  onOpen: () => void
}) {
  return (
    <section className={`envelope-screen ${opening ? "is-opening" : ""}`} aria-label="Invitación cerrada">
      <div className="intro-grain" />
      <div className="branch branch-left" aria-hidden="true"><span className="text-mark">✳︎</span></div>
      <div className="branch branch-right" aria-hidden="true"><span className="text-mark">✳︎</span></div>
      <div className="envelope-wrap">
        <div className="envelope-card">
          <div className="envelope-topline">MISTIK SOCIETY <span>·</span> TE INVITA</div>
          <div className="envelope-title">Raíz <i>&</i><br />Renacer</div>
          <p>ALQUIMIA DE LOS SENTIDOS</p>
          {guest && (
            <div className="envelope-recipient">
              <span>INVITACIÓN PERSONALIZADA PARA</span>
              <strong>{guest.full_name}</strong>
            </div>
          )}
          <div className="seal" aria-hidden="true">M<span className="text-mark">✳︎</span></div>
        </div>
        <div className="envelope-flap" />
      </div>
      <div className="intro-footer">
        <span>19 · XII · 2026</span>
        <button className="open-button" onClick={onOpen} disabled={opening}>
          {opening ? "Preparando tu experiencia…" : "Abrir invitación"}<ArrowUpRight size={15} />
        </button>
        <span>TEPOZTLÁN, MORELOS</span>
      </div>
    </section>
  )
}
