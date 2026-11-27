"use client"

import { createSupabaseBrowserClient } from "@/lib/supabase/browser"

export interface CheckInResult {
  status: "valid" | "used" | "cancelled" | "not_found"
  guest?: {
    fullName: string
    allowedCompanions: number
  }
}

const eventSlug = process.env.NEXT_PUBLIC_EVENT_SLUG || "raiz-renacer"

export async function validateEventPass(token: string): Promise<CheckInResult> {
  const { data, error } = await createSupabaseBrowserClient().rpc("validate_event_pass", {
    p_event_slug: eventSlug,
    p_token: token,
  })
  if (error) throw new Error(`No se pudo validar el pase: ${error.message}`)
  const result = Array.isArray(data) ? data[0] : data
  if (!result || result.result === "not_found") return { status: "not_found" }
  return {
    status: result.result === "accepted" ? "valid" : result.result,
    guest: result.full_name ? { fullName: result.full_name, allowedCompanions: Number(result.allowed_companions) } : undefined,
  }
}

export async function registerEventCheckIn(token: string): Promise<string> {
  const { data, error } = await createSupabaseBrowserClient().rpc("register_event_checkin", {
    p_event_slug: eventSlug,
    p_token: token,
  })
  if (error) throw new Error(`No se pudo registrar la entrada: ${error.message}`)
  const result = Array.isArray(data) ? data[0] : data
  return result?.result || "not_found"
}
