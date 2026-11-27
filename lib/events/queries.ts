import { createSupabaseServerClient } from "@/lib/supabase/server"
import { getPublicLocationLabel } from "./location"
import type { EventContent, EventMenuItem, EventRecord, EventSettings, PublicEvent, PublicGuestRecord, PublicPassRecord } from "./types"

export async function getPublicEventBySlug(slug: string): Promise<PublicEvent | null> {
  const supabase = await createSupabaseServerClient()
  const { data: event, error: eventError } = await supabase
    .from("events")
    .select("id, slug, name, subtitle, description, event_date, location_label, location_url, price, status")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle<EventRecord>()

  if (eventError) throw new Error(`No se pudo cargar el evento: ${eventError.message}`)
  if (!event) return null

  const [settingsResult, contentResult, menuResult] = await Promise.all([
    supabase.from("event_settings").select("*").eq("event_id", event.id).maybeSingle<EventSettings>(),
    supabase.from("event_content").select("*").eq("event_id", event.id).eq("is_visible", true).order("sort_order").returns<EventContent[]>(),
    supabase.from("event_menu_items").select("*").eq("event_id", event.id).eq("is_visible", true).order("sort_order").returns<EventMenuItem[]>(),
  ])

  if (settingsResult.error) throw new Error(`No se pudo cargar la configuración del evento: ${settingsResult.error.message}`)
  if (contentResult.error) throw new Error(`No se pudo cargar el contenido del evento: ${contentResult.error.message}`)
  if (menuResult.error) throw new Error(`No se pudo cargar el menú del evento: ${menuResult.error.message}`)

  return {
    event: {
      ...event,
      location_label: getPublicLocationLabel(event.location_label),
    },
    settings: settingsResult.data,
    content: contentResult.data ?? [],
    menu: menuResult.data ?? [],
  }
}

export async function getPublicGuestByToken(eventSlug: string, token: string): Promise<PublicGuestRecord | null> {
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase.rpc("get_public_guest_by_token", {
    p_event_slug: eventSlug,
    p_token: token,
  })

  if (error) throw new Error(`No se pudo cargar la invitación personalizada: ${error.message}`)
  if (!Array.isArray(data) || data.length === 0) return null
  return data[0] as PublicGuestRecord
}

export async function getPublicPassByToken(eventSlug: string, token: string): Promise<PublicPassRecord | null> {
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase.rpc("get_public_pass_by_token", {
    p_event_slug: eventSlug,
    p_token: token,
  })

  if (error) throw new Error(`No se pudo cargar el pase: ${error.message}`)
  if (!Array.isArray(data) || data.length === 0) return null
  return data[0] as PublicPassRecord
}
