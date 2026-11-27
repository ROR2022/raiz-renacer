export const defaultMusicUrl = process.env.NEXT_PUBLIC_INVITATION_MUSIC_URL || "/music.mp3"

export const businessWhatsappUrl =
  "https://wa.me/527777937484?text=Hola%2C%20quiero%20crear%20una%20experiencia%20digital%20para%20mi%20evento."

export const raizRenacerWhatsappMessage =
  "Hola me interesa tu evento Raiz & Renacer me pueden dar mas información, gracias."

export function getWhatsappUrl(phone: string, message = raizRenacerWhatsappMessage) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export const ritualPhrases = [
  "Honrar lo vivido.",
  "Liberar lo que pesa.",
  "Abrirte a recibir.",
  "Volver a saborear la vida.",
]

export const experienceElements = [
  { n: "I", t: "Tierra", d: "Volver a lo esencial, reconocer aquello que nos sostiene." },
  { n: "II", t: "Fuego", d: "Dejar que la llama transforme lo que ya cumplió su ciclo." },
  { n: "III", t: "Sentidos", d: "Habitar el presente a través del aroma, el sabor y la textura." },
  { n: "IV", t: "Renacer", d: "Abrir espacio para lo nuevo, con intención y ligereza." },
]

export const menu = [
  {
    title: "De la tierra",
    description: "Hummus de habas verdes con tostadas de maíz criollo.",
    pairing: "Gin, pepino, limón eureka y syrup de lemongrass.",
  },
  {
    title: "Del fuego al maíz",
    description: "Ravioli de hongos y pork belly con salsa de betabel ahumado.",
    pairing: "Jerez, manzana verde, miel de agave y limón eureka.",
  },
  {
    title: "Cordero o salmón glaseado",
    description: "Cordero a las brasas o salmón glaseado con higo tatemado, queso feta y brotes del huerto.",
    pairing: "Tequila blanco, toronja, limón eureka y soda de albahaca.",
  },
  {
    title: "Tarta de elote con queso",
    description: "Tarta de elote con queso en hoja de totomoxtle.",
    pairing: "Espresso, Licor 43 y jarabe de maíz tostado.",
  },
]
