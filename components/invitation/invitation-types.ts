import type { PublicEvent, PublicGuestRecord } from "@/lib/events/types"

export type InvitationGuest = Pick<PublicGuestRecord, "allowed_companions" | "public_token"> & {
  full_name: string
  personal_message?: string | null
  status: "pending" | "sent" | "confirmed" | "declined" | "checked_in" | "cancelled"
}

export type InvitationProps = {
  guest?: InvitationGuest | null
  event?: PublicEvent | null
}

export type RsvpState = "idle" | "sending" | "success" | "error"
