import { mockGuests, type Guest, type GuestStatus } from "@/lib/guests";

export interface RsvpData {
  name: string;
  contact: string;
  attending: string;
  companions: number;
  dietary: string;
  comments: string;
  token?: string;
}
export interface GuestInput {
  fullName: string;
  phone?: string;
  email?: string;
  allowedCompanions: number;
  dietaryRestrictions?: string;
  personalMessage?: string;
  status: GuestStatus;
}

const guests = [...mockGuests];
const rsvpSubmissions: (RsvpData & { submittedAt: string })[] = [];
const pause = () => new Promise((resolve) => setTimeout(resolve, 250));
export async function getGuestByToken(token: string): Promise<Guest | null> {
  return guests.find((g) => g.publicToken === token) ?? null;
}
export async function getGuests(): Promise<Guest[]> {
  await pause();
  return [...guests];
}
export async function createGuest(data: GuestInput): Promise<Guest> {
  await pause();
  const now = new Date().toISOString();
  const guest: Guest = {
    ...data,
    id: `gst-${Date.now()}`,
    publicToken: crypto.randomUUID().slice(0, 12),
    createdAt: now,
    updatedAt: now,
  };
  guests.unshift(guest);
  return guest;
}
export async function updateGuest(
  id: string,
  data: Partial<GuestInput>,
): Promise<Guest | null> {
  await pause();
  const index = guests.findIndex((g) => g.id === id);
  if (index < 0) return null;
  guests[index] = {
    ...guests[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  return guests[index];
}
export async function deleteGuest(id: string): Promise<boolean> {
  await pause();
  const index = guests.findIndex((g) => g.id === id);
  if (index < 0) return false;
  guests.splice(index, 1);
  return true;
}
export async function createGuestPass(
  id: string,
): Promise<{ token: string; url: string }> {
  const guest = guests.find((g) => g.id === id);
  if (!guest) throw new Error("Invitado no encontrado");
  guest.qrToken ??= `QR-${guest.id}`;
  return { token: guest.qrToken, url: `/pase/${guest.publicToken}` };
}
export async function validatePass(
  token: string,
): Promise<{
  status: "valid" | "used" | "cancelled" | "not_found";
  guest?: Guest;
}> {
  const guest = guests.find((g) => g.qrToken === token);
  if (!guest) return { status: "not_found" };
  if (guest.status === "checked_in") return { status: "used", guest };
  if (guest.status === "cancelled") return { status: "cancelled", guest };
  if (guest.status !== "confirmed") return { status: "not_found", guest };
  return { status: "valid", guest };
}
export async function registerCheckIn(passId: string): Promise<Guest | null> {
  const guest = guests.find((g) => g.qrToken === passId);
  if (!guest || guest.status !== "confirmed") return null;
  guest.status = "checked_in";
  guest.updatedAt = new Date().toISOString();
  return guest;
}
export async function submitRsvp(data: RsvpData): Promise<void> {
  await pause();
  const guest = data.token
    ? guests.find((g) => g.publicToken === data.token)
    : undefined;
  if (!data.name.trim() || !data.contact.trim())
    throw new Error("Completa los datos requeridos");
  if (
    !Number.isInteger(data.companions) ||
    data.companions < 0 ||
    data.companions > (guest?.allowedCompanions ?? 4)
  )
    throw new Error("El número de acompañantes supera el límite autorizado");
  if (data.token && !guest) throw new Error("La invitación no es válida");
  if (guest?.status === "cancelled")
    throw new Error("Esta invitación fue cancelada");
  rsvpSubmissions.push({ ...data, submittedAt: new Date().toISOString() });
  if (guest) {
    guest.status = data.attending === "yes" ? "confirmed" : "declined";
    if (guest.status === "confirmed") guest.qrToken ??= `QR-${guest.id}`;
    guest.updatedAt = new Date().toISOString();
  }
}
