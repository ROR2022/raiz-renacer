import { NextResponse } from "next/server"
import { submitPublicRsvpToSupabase } from "@/lib/rsvp/services"

export async function POST(request: Request) {
  let input: unknown
  try {
    input = await request.json()
  } catch {
    return NextResponse.json({ error: "El formato de la respuesta no es válido." }, { status: 400 })
  }

  if (!input || typeof input !== "object") return NextResponse.json({ error: "Completa los datos requeridos." }, { status: 400 })
  const body = input as Record<string, unknown>
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : ""
  const contact = typeof body.contact === "string" ? body.contact.trim().slice(0, 160) : ""
  const attending = body.attending === "yes" || body.attending === "no" ? body.attending : ""
  const companions = typeof body.companions === "number" ? body.companions : Number.NaN
  const dietary = typeof body.dietary === "string" ? body.dietary.trim().slice(0, 500) : ""
  const comments = typeof body.comments === "string" ? body.comments.trim().slice(0, 1000) : ""
  const token = typeof body.token === "string" ? body.token.trim().slice(0, 100) : undefined
  const eventSlug = typeof body.eventSlug === "string" ? body.eventSlug.trim().slice(0, 120) : ""

  if (!name || !contact || !attending || !Number.isInteger(companions) || companions < 0 || companions > 10) {
    return NextResponse.json({ error: "Revisa nombre, contacto, respuesta y acompañantes." }, { status: 400 })
  }

  try {
    const result = await submitPublicRsvpToSupabase({
      eventSlug: eventSlug || process.env.NEXT_PUBLIC_EVENT_SLUG || "raiz-renacer",
      token,
      name,
      contact,
      attending: attending === "yes",
      companionsCount: companions,
      dietaryRestrictions: dietary,
      comments,
    })
    return NextResponse.json({
      ok: true,
      reservationStatus: result?.reservation_status ?? null,
      invitationToken: result?.public_token ?? null,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : "No pudimos registrar la respuesta."
    return NextResponse.json({ error: message }, { status: 400 })
  }
}
