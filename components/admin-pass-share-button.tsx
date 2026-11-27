"use client"

import { useState } from "react"
import { MessageCircle } from "lucide-react"
import QRCode from "qrcode"
import { createGuestPass } from "@/lib/guests/admin-services"

function dataUrlToFile(dataUrl: string, fileName: string): File {
  const [header, encoded] = dataUrl.split(",")
  const mime = header.match(/data:(.*?);base64/)?.[1] || "image/png"
  const binary = atob(encoded)
  const bytes = new Uint8Array(binary.length)
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
  return new File([bytes], fileName, { type: mime })
}

export function AdminPassShareButton({ guestId, guestName }: { guestId: string; guestName: string }) {
  const [loading, setLoading] = useState(false)

  async function sharePass() {
    setLoading(true)
    try {
      const pass = await createGuestPass(guestId)
      if (!pass.token || !pass.url) throw new Error("Genera el pase QR antes de compartirlo.")

      const passUrl = new URL(pass.url, window.location.origin).toString()
      const qrDataUrl = await QRCode.toDataURL(passUrl, {
        margin: 1,
        width: 440,
        color: { dark: "#1B120F", light: "#FFFFFF" },
      })
      const file = dataUrlToFile(qrDataUrl, `pase-qr-${guestName}.png`)
      const text = `Hola, te comparto el pase de ${guestName} para Raíz & Renacer:\n${passUrl}`

      if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
        await navigator.share({ title: `Pase de ${guestName}`, text, files: [file] })
        return
      }

      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer")
    } finally {
      setLoading(false)
    }
  }

  return (
    <button type="button" title={`Compartir QR y enlace de ${guestName} por WhatsApp`} aria-label={`Compartir QR y enlace de ${guestName} por WhatsApp`} onClick={sharePass} disabled={loading}>
      <MessageCircle size={13} />
    </button>
  )
}
