import GuestPass from "@/components/guest-pass"
import { getPublicEventBySlug, getPublicPassByToken } from "@/lib/events/queries"
import QRCode from "qrcode"

export default async function EventPassPage({ params }: { params: Promise<{ slug: string; token: string }> }) {
  const { slug, token } = await params
  const [event, pass] = await Promise.all([getPublicEventBySlug(slug), getPublicPassByToken(slug, token)])
  const passUrl = process.env.NEXT_PUBLIC_SITE_URL
    ? `${process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")}/evento/${slug}/pase/${token}`
    : `/evento/${slug}/pase/${token}`
  const qrDataUrl = pass ? await QRCode.toDataURL(passUrl, { margin: 1, width: 220, color: { dark: "#1B120F", light: "#FFFFFF" } }) : undefined
  const invitationUrl = `/evento/${slug}/invitacion/${token}`
  return <GuestPass pass={pass} qrDataUrl={qrDataUrl} passUrl={passUrl} invitationUrl={invitationUrl} fallbackGuest={null} event={event} />
}
