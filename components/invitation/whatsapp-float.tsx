export function WhatsappFloat({ phone }: { phone: string }) {
  if (!phone) return null
  return (
    <a className="whatsapp-float" href={`https://wa.me/${phone}`} aria-label="Escribir a Mistik Society por WhatsApp" target="_blank" rel="noreferrer">
      WA
    </a>
  )
}
