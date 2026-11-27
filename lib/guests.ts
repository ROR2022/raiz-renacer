export type GuestStatus = "pending" | "sent" | "confirmed" | "declined" | "checked_in" | "cancelled"
export type ReservationStatus = "new" | "pending_payment" | "payment_review" | "approved" | "declined"
export type AccessStatus = "pending" | "authorized" | "revoked"
export type AttendanceStatus = "confirmed" | "declined" | "pending"

export interface Guest {
  id: string
  fullName: string
  phone?: string
  email?: string
  allowedCompanions: number
  dietaryRestrictions?: string
  personalMessage?: string
  status: GuestStatus
  accessStatus?: AccessStatus
  attendanceStatus?: AttendanceStatus
  attendanceSubmittedAt?: string
  reservationStatus?: ReservationStatus
  requestedAt?: string
  reviewedAt?: string
  adminNote?: string
  adminSeenAt?: string
  publicToken: string
  qrToken?: string
  createdAt: string
  updatedAt: string
}

export const mockGuests: Guest[] = [
  { id: "gst-001", fullName: "Alejandra Ríos", phone: "+52 55 1234 5678", email: "alejandra@example.com", allowedCompanions: 1, dietaryRestrictions: "Sin gluten", personalMessage: "Nos alegra compartir este ritual contigo.", status: "confirmed", publicToken: "alejandra", qrToken: "QR-RAIZ-001", createdAt: "2026-10-12T10:00:00Z", updatedAt: "2026-11-02T09:30:00Z" },
  { id: "gst-002", fullName: "Mateo Velasco", phone: "+52 55 2345 6789", email: "mateo@example.com", allowedCompanions: 0, status: "sent", publicToken: "mateo", qrToken: "QR-RAIZ-002", createdAt: "2026-10-14T12:00:00Z", updatedAt: "2026-10-14T12:00:00Z" },
  { id: "gst-003", fullName: "Lucía Fernández", phone: "+52 55 3456 7890", email: "lucia@example.com", allowedCompanions: 2, dietaryRestrictions: "Vegetariana", status: "pending", publicToken: "lucia", createdAt: "2026-10-18T15:00:00Z", updatedAt: "2026-10-18T15:00:00Z" },
  { id: "gst-004", fullName: "Tomás Ortega", phone: "+52 55 4567 8901", email: "tomas@example.com", allowedCompanions: 1, status: "checked_in", publicToken: "tomas", qrToken: "QR-RAIZ-004", createdAt: "2026-10-20T08:00:00Z", updatedAt: "2026-11-20T20:00:00Z" },
  { id: "gst-005", fullName: "Inés Salgado", phone: "+52 55 5678 9012", email: "ines@example.com", allowedCompanions: 0, status: "declined", publicToken: "ines", createdAt: "2026-10-21T14:00:00Z", updatedAt: "2026-11-01T14:00:00Z" },
  { id: "gst-006", fullName: "Diego Luna", phone: "+52 55 6789 0123", email: "diego@example.com", allowedCompanions: 1, status: "cancelled", publicToken: "diego", createdAt: "2026-10-22T09:00:00Z", updatedAt: "2026-11-03T09:00:00Z" },
]
