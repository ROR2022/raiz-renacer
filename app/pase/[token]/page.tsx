import GuestPass from "@/components/guest-pass"
import { getPublicPassByToken } from "@/lib/events/queries"
import QRCode from "qrcode"

export default async function PassPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const eventSlug = process.env.NEXT_PUBLIC_EVENT_SLUG || "raiz-renacer"
  const pass = await getPublicPassByToken(eventSlug, token)
  const passUrl = process.env.NEXT_PUBLIC_SITE_URL ? `${process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")}/evento/${eventSlug}/pase/${token}` : `/evento/${eventSlug}/pase/${token}`
  const qrDataUrl = pass ? await QRCode.toDataURL(passUrl, { margin: 1, width: 220, color: { dark: "#1B120F", light: "#FFFFFF" } }) : undefined
  const invitationUrl = `/evento/${eventSlug}/invitacion/${token}`
  return <GuestPass pass={pass} qrDataUrl={qrDataUrl} passUrl={passUrl} invitationUrl={invitationUrl} fallbackGuest={null} />
}
