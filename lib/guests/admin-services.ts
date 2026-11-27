"use client"

import { createSupabaseBrowserClient } from "@/lib/supabase/browser"
import type { AccessStatus, AttendanceStatus, Guest, GuestStatus, ReservationStatus } from "@/lib/guests"
import type { GuestInput } from "@/lib/services"

const eventSlug = process.env.NEXT_PUBLIC_EVENT_SLUG || "raiz-renacer"

async function getEventId() {
  const { data, error } = await createSupabaseBrowserClient().from("events").select("id").eq("slug", eventSlug).maybeSingle()
  if (error) throw new Error(`No se pudo cargar el evento: ${error.message}`)
  const event = data as { id: string } | null
  if (!event) throw new Error("El evento configurado no existe.")
  return event.id
}

function mapGuest(row: Record<string, unknown>, rsvp?: { attending: boolean; submitted_at: string }): Guest {
  return {
    id: String(row.id),
    fullName: String(row.full_name),
    phone: typeof row.phone === "string" ? row.phone : undefined,
    email: typeof row.email === "string" ? row.email : undefined,
    allowedCompanions: Number(row.allowed_companions),
    dietaryRestrictions: typeof row.dietary_restrictions === "string" ? row.dietary_restrictions : undefined,
    personalMessage: typeof row.personal_message === "string" ? row.personal_message : undefined,
    status: row.status as GuestStatus,
    accessStatus: row.access_status as AccessStatus,
    attendanceStatus: rsvp ? (rsvp.attending ? "confirmed" : "declined") : "pending" as AttendanceStatus,
    attendanceSubmittedAt: rsvp?.submitted_at,
    reservationStatus: row.reservation_status as ReservationStatus,
    requestedAt: String(row.reservation_requested_at || row.created_at),
    reviewedAt: typeof row.reservation_reviewed_at === "string" ? row.reservation_reviewed_at : undefined,
    adminNote: typeof row.reservation_admin_note === "string" ? row.reservation_admin_note : undefined,
    adminSeenAt: typeof row.reservation_admin_seen_at === "string" ? row.reservation_admin_seen_at : undefined,
    publicToken: typeof row.public_token === "string" ? row.public_token : "",
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  }
}

export async function getGuests(): Promise<Guest[]> {
  const eventId = await getEventId()
  const { data, error } = await createSupabaseBrowserClient()
    .from("guests")
    .select("id, full_name, phone, email, allowed_companions, dietary_restrictions, personal_message, status, access_status, reservation_status, reservation_requested_at, reservation_reviewed_at, reservation_admin_note, reservation_admin_seen_at, created_at, updated_at")
    .eq("event_id", eventId)
    .order("created_at", { ascending: false })

  if (error) throw new Error(`No se pudieron cargar los invitados: ${error.message}`)
  const { data: rsvps, error: rsvpError } = await createSupabaseBrowserClient()
    .from("rsvps")
    .select("guest_id, attending, submitted_at")
    .eq("event_id", eventId)
    .order("submitted_at", { ascending: false })

  if (rsvpError) throw new Error(`No se pudieron cargar las confirmaciones: ${rsvpError.message}`)
  const latestRsvp = new Map<string, { attending: boolean; submitted_at: string }>()
  const rsvpRows = (rsvps ?? []) as Array<{ guest_id: string; attending: boolean; submitted_at: string }>
  for (const rsvp of rsvpRows) {
    if (!latestRsvp.has(String(rsvp.guest_id))) latestRsvp.set(String(rsvp.guest_id), { attending: rsvp.attending === true, submitted_at: String(rsvp.submitted_at) })
  }
  const guestRows = (data ?? []) as Array<Record<string, unknown>>
  return guestRows.map(row => mapGuest(row, latestRsvp.get(String(row.id))))
}

export async function createGuest(data: GuestInput): Promise<Guest> {
  const { data: result, error } = await createSupabaseBrowserClient().rpc("create_event_guest", {
    p_event_slug: eventSlug,
    p_full_name: data.fullName,
    p_phone: data.phone || null,
    p_email: data.email || null,
    p_allowed_companions: data.allowedCompanions,
    p_dietary_restrictions: data.dietaryRestrictions || null,
    p_personal_message: data.personalMessage || null,
    p_status: data.status,
  })

  if (error) throw new Error(`No se pudo crear el invitado: ${error.message}`)
  const created = Array.isArray(result) ? result[0] : result
  if (!created) throw new Error("Supabase no devolvió el invitado creado.")

  const now = new Date().toISOString()
  return {
    id: String(created.guest_id),
    fullName: data.fullName,
    phone: data.phone,
    email: data.email,
    allowedCompanions: data.allowedCompanions,
    dietaryRestrictions: data.dietaryRestrictions,
    personalMessage: data.personalMessage,
    status: data.status,
    accessStatus: data.status === "confirmed" ? "authorized" : data.status === "cancelled" ? "revoked" : "pending",
    reservationStatus: "pending_payment",
    requestedAt: now,
    publicToken: String(created.public_token),
    createdAt: now,
    updatedAt: now,
  }
}

export async function updateGuest(id: string, data: Partial<GuestInput>): Promise<Guest | null> {
  const { data: row, error } = await createSupabaseBrowserClient()
    .from("guests")
    .update({
      ...(data.fullName !== undefined ? { full_name: data.fullName } : {}),
      ...(data.phone !== undefined ? { phone: data.phone || null } : {}),
      ...(data.email !== undefined ? { email: data.email || null } : {}),
      ...(data.allowedCompanions !== undefined ? { allowed_companions: data.allowedCompanions } : {}),
      ...(data.dietaryRestrictions !== undefined ? { dietary_restrictions: data.dietaryRestrictions || null } : {}),
      ...(data.personalMessage !== undefined ? { personal_message: data.personalMessage || null } : {}),
      ...(data.status !== undefined ? { status: data.status } : {}),
      ...(data.status !== undefined ? { access_status: data.status === "confirmed" || data.status === "checked_in" ? "authorized" : data.status === "cancelled" ? "revoked" : "pending" } : {}),
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("id, full_name, phone, email, allowed_companions, dietary_restrictions, personal_message, status, access_status, reservation_status, reservation_requested_at, reservation_reviewed_at, reservation_admin_note, reservation_admin_seen_at, created_at, updated_at")
    .maybeSingle()

  if (error) throw new Error(`No se pudo actualizar el invitado: ${error.message}`)
  return row ? mapGuest(row) : null
}

export async function approveReservation(id: string, note?: string): Promise<void> {
  const { error } = await createSupabaseBrowserClient().rpc("approve_guest_reservation", {
    p_guest_id: id,
    p_admin_note: note || null,
  })
  if (error) throw new Error(`No se pudo aprobar la reservación: ${error.message}`)
}

export async function reopenReservation(id: string, note?: string): Promise<void> {
  const { error } = await createSupabaseBrowserClient().rpc("reopen_guest_reservation", {
    p_guest_id: id,
    p_admin_note: note || null,
  })
  if (error) throw new Error(`No se pudo reabrir el pago: ${error.message}`)
}

export async function markReservationSeen(id: string): Promise<void> {
  const { error } = await createSupabaseBrowserClient().rpc("mark_guest_reservation_seen", { p_guest_id: id })
  if (error) throw new Error(`No se pudo actualizar la reservación: ${error.message}`)
}

export async function createGuestPass(id: string): Promise<{ token: string | null; url: string | null; alreadyExists: boolean }> {
  const { data, error } = await createSupabaseBrowserClient().rpc("create_guest_pass", { p_guest_id: id })
  if (error) throw new Error(`No se pudo generar el pase: ${error.message}`)
  const result = Array.isArray(data) ? data[0] : data
  if (!result) throw new Error("Supabase no devolvió el pase generado.")
  const token = typeof result.pass_token === "string" ? result.pass_token : null
  return {
    token,
    url: token ? `/evento/${eventSlug}/pase/${token}` : null,
    alreadyExists: result.already_exists === true,
  }
}

export async function rotateGuestInvitationToken(id: string): Promise<{ token: string; url: string }> {
  const { data, error } = await createSupabaseBrowserClient().rpc("rotate_guest_invitation_token", { p_guest_id: id })
  if (error) throw new Error(`No se pudo generar el enlace: ${error.message}`)
  const result = Array.isArray(data) ? data[0] : data
  if (!result) throw new Error("Supabase no devolvió el enlace generado.")
  return { token: String(result.public_token), url: `/evento/${eventSlug}/invitacion/${result.public_token}` }
}
