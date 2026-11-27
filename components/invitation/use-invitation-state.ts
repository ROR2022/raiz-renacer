import { useState } from "react"
import { submitPublicRsvp } from "@/lib/public-services"
import type { PublicEvent } from "@/lib/events/types"
import { defaultMusicUrl } from "./invitation-data"
import type { InvitationGuest, RsvpState } from "./invitation-types"

export function useInvitationState({ event, guest }: { event: PublicEvent | null; guest: InvitationGuest | null }) {
  const [opened, setOpened] = useState(false)
  const [opening, setOpening] = useState(false)
  const [locationRevealed, setLocationRevealed] = useState(false)
  const [rsvpState, setRsvpState] = useState<RsvpState>("idle")
  const [rsvpConfirmed, setRsvpConfirmed] = useState(false)
  const [reservationLink, setReservationLink] = useState<string | null>(null)
  const [dishOpen, setDishOpen] = useState<number | null>(null)

  const eventName = event?.event.name || "Raíz & Renacer"
  const eventSubtitle = event?.event.subtitle || "Alquimia de los sentidos"
  const eventLocation = event?.event.location_label || "Ubicación secreta · Tepoztlán, Morelos"
  const eventDate = event?.event.event_date || "2026-12-19T19:00:00-06:00"
  const eventPrice = event?.event.price ? `$${event.event.price.toLocaleString("es-MX")} MXN` : "$2,500 MXN"
  const whatsappDisplay = event?.settings?.whatsapp_phone?.trim() || ""
  const whatsappPhone = whatsappDisplay.replace(/\D/g, "")
  const contactEmail = event?.settings?.contact_email?.trim() || "mistiksociety@gmail.com"
  const instagramUrl = event?.settings?.instagram_url?.trim() || "https://instagram.com/mistik_experience"

  const openInvitation = () => {
    if (opening || opened) return
    setOpening(true)
    const audio = document.querySelector<HTMLAudioElement>("#invitation-audio")
    if (audio && (event?.settings?.music_url || defaultMusicUrl)) audio.play().catch(() => {})
    window.setTimeout(() => {
      setOpened(true)
      setOpening(false)
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 150 : 1450)
  }

  async function handleRsvp(formData: FormData) {
    setRsvpState("sending")
    try {
      const attending = String(formData.get("attending"))
      const result = await submitPublicRsvp({
        eventSlug: event?.event.slug,
        name: String(formData.get("name")),
        contact: String(formData.get("contact")),
        attending,
        companions: Number(formData.get("companions")),
        dietary: String(formData.get("dietary")),
        comments: String(formData.get("comments")),
        token: guest?.public_token,
      })
      setRsvpConfirmed(attending === "yes")
      setReservationLink(
        result.invitationToken
          ? event?.event.slug
            ? `/evento/${event.event.slug}/invitacion/${result.invitationToken}`
            : `/invitacion/${result.invitationToken}`
          : null,
      )
      setRsvpState("success")
    } catch {
      setRsvpState("error")
    }
  }

  return {
    opened,
    opening,
    locationRevealed,
    rsvpState,
    rsvpConfirmed,
    reservationLink,
    dishOpen,
    setLocationRevealed,
    setDishOpen,
    openInvitation,
    handleRsvp,
    eventName,
    eventSubtitle,
    eventLocation,
    eventDate,
    eventPrice,
    whatsappDisplay,
    whatsappPhone,
    contactEmail,
    instagramUrl,
  }
}
