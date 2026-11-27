import Invitation from "@/components/invitation"
import { getPublicEventBySlug, getPublicGuestByToken } from "@/lib/events/queries"

export default async function PersonalizedInvitation({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const eventSlug = process.env.NEXT_PUBLIC_EVENT_SLUG || "raiz-renacer"
  const [event, publicRecord] = await Promise.all([getPublicEventBySlug(eventSlug), getPublicGuestByToken(eventSlug, token)])
  const guest = publicRecord
    ? { full_name: publicRecord.full_name, allowed_companions: publicRecord.allowed_companions, personal_message: publicRecord.personal_message ?? undefined, status: publicRecord.status as "pending" | "sent" | "confirmed" | "declined" | "checked_in" | "cancelled", public_token: publicRecord.public_token }
    : null
  return <Invitation guest={guest} event={event} />
}
