export interface EventRecord {
  id: string
  slug: string
  name: string
  subtitle: string | null
  description: string | null
  event_date: string
  location_label: string | null
  location_url: string | null
  price: number | null
  status: "draft" | "published" | "finished" | "archived"
}

export interface EventSettings {
  event_id: string
  primary_color: string
  secondary_color: string
  accent_color: string
  background_color: string
  text_color: string
  heading_font: string | null
  body_font: string | null
  music_url: string | null
  hero_image_url: string | null
  logo_image_url: string | null
  texture_image_url: string | null
  whatsapp_phone: string | null
  contact_email: string | null
  instagram_url: string | null
  show_countdown: boolean
  show_location: boolean
  location_reveal_requires_rsvp: boolean
}

export interface EventContent {
  id: string
  event_id: string
  section_key: string
  title: string | null
  subtitle: string | null
  body: string | null
  sort_order: number
  is_visible: boolean
}

export interface EventMenuItem {
  id: string
  event_id: string
  title: string
  description: string | null
  pairing: string | null
  image_asset_id: string | null
  sort_order: number
  is_visible: boolean
}

export interface PublicGuestRecord {
  event_id: string
  guest_id: string
  full_name: string
  allowed_companions: number
  personal_message: string | null
  status: string
  public_token: string
}

export interface PublicPassRecord {
  event_id: string
  pass_id: string
  guest_id: string
  full_name: string
  allowed_companions: number
  guest_status: string
  pass_status: string
  access_status: string
  reservation_status: string
}

export interface PublicEvent {
  event: EventRecord
  settings: EventSettings | null
  content: EventContent[]
  menu: EventMenuItem[]
}
