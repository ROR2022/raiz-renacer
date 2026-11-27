import { getWhatsappUrl } from "./invitation-data"

export function WhatsappFloat({ phone }: { phone: string }) {
  if (!phone) return null
  return (
    <a className="whatsapp-float" href={getWhatsappUrl(phone)} aria-label="Escribir a Mistik Society por WhatsApp" target="_blank" rel="noreferrer">
      WA
    </a>
  )
}
