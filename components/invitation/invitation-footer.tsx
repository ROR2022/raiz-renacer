import { ArrowUpRight } from "lucide-react"

export function InvitationFooter({ whatsappDisplay, contactEmail, instagramUrl }: {
  whatsappDisplay: string
  contactEmail: string
  instagramUrl: string
}) {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a href="#inicio" className="footer-title">Volver a saborear<br /><em>la vida.</em></a>
        <div className="footer-contact">
          {whatsappDisplay && <a href={`tel:+${whatsappDisplay.replace(/\D/g, "")}`}>{whatsappDisplay}</a>}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <a href={instagramUrl} target="_blank" rel="noreferrer">@mistik_experience <ArrowUpRight size={13} /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>MISTIK SOCIETY · 2026</span>
        <span>HECHO CON INTENCIÓN</span>
        <a href="/admin/login">Acceso administrativo</a>
      </div>
    </footer>
  )
}
