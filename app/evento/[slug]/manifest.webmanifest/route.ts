import { NextResponse } from "next/server"
import { getPublicEventBySlug } from "@/lib/events/queries"

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const event = await getPublicEventBySlug(slug)
  const name = event?.event.name || "Raíz & Renacer"

  return NextResponse.json({
    name,
    short_name: name,
    description: event?.event.subtitle || "Invitación digital del evento",
    start_url: `/evento/${slug}`,
    scope: `/evento/${slug}/`,
    display: "standalone",
    background_color: "#100B09",
    theme_color: "#100B09",
    lang: "es-MX",
    icons: [
      { src: "/raiz-renacer-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/raiz-renacer-icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/raiz-renacer-icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  })
}
