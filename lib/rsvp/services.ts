import { createSupabaseServerClient } from "@/lib/supabase/server"

export interface PublicRsvpInput {
  eventSlug: string
  token?: string
  name: string
  contact: string
  attending: boolean
  companionsCount: number
  dietaryRestrictions?: string
  comments?: string
}

export async function submitPublicRsvpToSupabase(input: PublicRsvpInput) {
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase.rpc("submit_public_rsvp", {
    p_event_slug: input.eventSlug,
    p_token: input.token || null,
    p_name: input.name,
    p_contact: input.contact,
    p_attending: input.attending,
    p_companions_count: input.companionsCount,
    p_dietary_restrictions: input.dietaryRestrictions || null,
    p_comments: input.comments || null,
  })

  if (error) throw new Error(error.message)
  return (Array.isArray(data) ? data[0] ?? null : data) as {
    public_token?: string | null
    reservation_status?: string | null
  } | null
}
