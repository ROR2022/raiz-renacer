const resource = (fileName: string) => `/recursos/${encodeURIComponent(fileName).replace(/%2F/g, "/")}`

export const raizRenacerAssets = {
  hero: resource("WhatsApp Image 2026-11-27 at 12.18.59 PM.jpeg"),
  welcome: resource("WhatsApp Image 2026-11-27 at 12.19.14 PM.jpeg"),
  concepts: resource("WhatsApp Image 2026-11-27 at 12.22.13 PM.jpeg"),
  itinerary: resource("WhatsApp Image 2026-11-27 at 12.21.58 PM.jpeg"),
  flyer: resource("WhatsApp Image 2026-11-27 at 12.21.20 PM.jpeg"),
  menuDetails: resource("cena-detalles.jpeg"),
  video: resource("WhatsApp Video 2026-11-27 at 12.22.23 PM.mp4"),
  menu: [
    resource("WhatsApp Image 2026-11-27 at 12.33.16 PM (3).jpeg"),
    resource("WhatsApp Image 2026-11-27 at 12.33.15 PM.jpeg"),
    resource("WhatsApp Image 2026-11-27 at 12.33.16 PM.jpeg"),
    resource("WhatsApp Image 2026-11-27 at 12.33.15 PM (1).jpeg"),
  ],
  people: {
    alejandra: resource("WhatsApp Image 2026-11-27 at 12.48.34 PM-2.jpeg"),
    chef: resource("WhatsApp Image 2026-11-27 at 12.33.16 PM (1).jpeg"),
  },
  space: [
    resource("WhatsApp Image 2026-11-27 at 12.18.27 PM.jpeg"),
    resource("WhatsApp Image 2026-11-27 at 12.18.27 PM (1).jpeg"),
  ],
} as const

export function isRaizRenacerEvent(eventName: string, slug: string) {
  const identity = `${eventName} ${slug}`.toLowerCase()
  return identity.includes("raiz") || identity.includes("renacer") || identity.includes("mistik")
}
