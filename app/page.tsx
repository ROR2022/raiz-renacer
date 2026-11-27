import Invitation from "@/components/invitation"
import { getPublicEventBySlug } from "@/lib/events/queries"

export default async function HomePage() {
  const event = await getPublicEventBySlug(process.env.NEXT_PUBLIC_EVENT_SLUG || "raiz-renacer")
  return <Invitation event={event} />
}
