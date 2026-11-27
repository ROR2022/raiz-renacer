import Invitation from "@/components/invitation"
import { getPublicEventBySlug, getPublicGuestByToken, getPublicPassByToken } from "@/lib/events/queries"

export default async function PersonalizedEventInvitation({ params }: { params: Promise<{ slug: string; token: string }> }) {
  const { slug, token } = await params
  const [event, publicRecord] = await Promise.all([getPublicEventBySlug(slug), getPublicGuestByToken(slug, token)])
  const passRecord = publicRecord ? null : await getPublicPassByToken(slug, token)
  const guest = publicRecord
    ? {
        full_name: publicRecord.full_name,
        allowed_companions: publicRecord.allowed_companions,
        personal_message: publicRecord.personal_message ?? undefined,
        status: publicRecord.status as "pending" | "sent" | "confirmed" | "declined" | "checked_in" | "cancelled",
        public_token: publicRecord.public_token,
      }
    : passRecord
      ? {
          full_name: passRecord.full_name,
          allowed_companions: passRecord.allowed_companions,
          personal_message: undefined,
          status: passRecord.guest_status as "pending" | "sent" | "confirmed" | "declined" | "checked_in" | "cancelled",
          public_token: token,
        }
      : null
  return <Invitation guest={guest} event={event} />
}
