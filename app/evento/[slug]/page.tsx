import Invitation from "@/components/invitation"
import { getPublicEventBySlug } from "@/lib/events/queries"

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const event = await getPublicEventBySlug(slug)
  return <Invitation event={event} />
}
