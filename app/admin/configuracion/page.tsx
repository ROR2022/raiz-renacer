import { EventSettingsAdmin } from "@/components/event-settings"
import { requireCeremoniasAdmin } from "@/lib/auth/guards"

export default async function EventSettingsPage() {
  await requireCeremoniasAdmin()
  return <div className="admin-page"><aside className="admin-sidebar"><a href="/admin/invitados" className="admin-brand">Mistik Society<small>GESTIÓN DEL EVENTO</small></a><nav className="admin-nav"><a href="/admin/invitados">Invitados</a><a href="/admin/check-in">Check-in</a><a className="active" href="/admin/configuracion">Configuración</a><a href="/">Ver invitación</a></nav><div className="admin-sidebar-foot">RAÍZ & RENACER<br/>19 DIC 2026 · TEPOZTLÁN</div></aside><main className="admin-main"><EventSettingsAdmin /></main></div>
}
