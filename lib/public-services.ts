export interface PublicRsvpData {
  eventSlug?: string;
  name: string;
  contact: string;
  attending: string;
  companions: number;
  dietary: string;
  comments: string;
  token?: string;
}
export async function submitPublicRsvp(
  data: PublicRsvpData,
): Promise<{
  reservationStatus?: string | null;
  invitationToken?: string | null;
}> {
  const response = await fetch("/api/rsvp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const result = await response.json().catch(() => null);
    throw new Error(result?.error || "No pudimos guardar tu respuesta");
  }
  return response.json();
}
