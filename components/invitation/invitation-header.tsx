import { ArrowUpRight } from "lucide-react"

export function InvitationHeader() {
  return (
    <header className="site-nav">
      <a href="#inicio" className="brand-mark">M<span className="text-mark">✳︎</span></a>
      <a href="#detalles">La experiencia</a>
      <a href="/admin/login" className="nav-admin">Admin</a>
      <a className="nav-cta" href="#confirmacion">Reservar mi lugar <ArrowUpRight size={14} /></a>
    </header>
  )
}
