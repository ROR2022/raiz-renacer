"use client"

import { useState } from "react"

function dataUrlToFile(dataUrl: string, fileName: string): File {
  const [header, encoded] = dataUrl.split(",")
  const mime = header.match(/data:(.*?);base64/)?.[1] || "image/png"
  const binary = atob(encoded)
  const bytes = new Uint8Array(binary.length)
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
  return new File([bytes], fileName, { type: mime })
}

export function PassShareActions({
  qrDataUrl,
  passUrl,
  guestName,
}: {
  qrDataUrl: string
  passUrl: string
  guestName: string
}) {
  const [notice, setNotice] = useState("")

  function getAbsoluteUrl() {
    return new URL(passUrl, window.location.origin).toString()
  }

  function downloadQr() {
    const link = document.createElement("a")
    link.href = qrDataUrl
    link.download = `pase-qr-${guestName.toLowerCase().replace(/[^a-z0-9]+/gi, "-")}.png`
    link.click()
  }

  async function sharePass() {
    const absoluteUrl = getAbsoluteUrl()
    const text = `Te comparto mi pase para Raíz & Renacer, ${guestName}:\n${absoluteUrl}`
    const file = dataUrlToFile(qrDataUrl, "pase-qr.png")

    if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
      try {
        await navigator.share({ title: "Pase Raíz & Renacer", text, files: [file] })
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return
      }
    }

    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer")
    setNotice("WhatsApp abrió el enlace. Para adjuntar también la imagen, usa el botón Compartir desde un teléfono compatible.")
  }

  return (
    <div style={{ display: "grid", gap: 9, marginTop: 18 }}>
      <button type="button" className="admin-action" onClick={downloadQr}>
        Descargar imagen QR
      </button>
      <button type="button" className="admin-action" onClick={sharePass}>
        Compartir QR y enlace por WhatsApp
      </button>
      {notice && <small className="guest-email" role="status">{notice}</small>}
    </div>
  )
}
