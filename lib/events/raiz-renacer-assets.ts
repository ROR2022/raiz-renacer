const resource = (fileName: string) => `/recursos/${encodeURIComponent(fileName).replace(/%2F/g, "/")}`

export const raizRenacerAssets = {
  hero: resource("raiz-renacer-hero.png"),
  welcome: resource("bienvenida-raiz-renacer.jpeg"),
  concepts: resource("raiz-renacer-tierra-renacer.png"),
  itinerary: resource("itinerario-ceremonial.jpeg"),
  flyer: resource("flyer-raiz-renacer.jpeg"),
  menuDetails: resource("menu-completo-raiz-renacer.jpeg"),
  video: resource("video-ritual-raiz-renacer.mp4"),
  menu: [
    resource("hummus01.jpeg"),
    resource("ravioli01.jpeg"),
    resource("menu-cordero-brasa.jpeg"),
    resource("menu-tarta-elote.jpeg"),
  ],
  people: {
    alejandra: resource("perfil-alejandra.jpeg"),
    chef: resource("perfil-chef-abraham.jpeg"),
  },
  space: [
    resource("espacio-terraza-01.jpeg"),
    resource("espacio-terraza-02.jpeg"),
  ],
} as const

export function isRaizRenacerEvent(eventName: string, slug: string) {
  const identity = `${eventName} ${slug}`.toLowerCase()
  return identity.includes("raiz") || identity.includes("renacer") || identity.includes("mistik")
}
