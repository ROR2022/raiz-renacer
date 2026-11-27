import type { EventContent, EventMenuItem, PublicEvent } from "./types"
import { isRaizRenacerEvent } from "./raiz-renacer-assets"
import { menu as raizRenacerMenu } from "@/components/invitation/invitation-data"

export type InvitationSectionContent = {
  title: string
  subtitle: string
  body: string
}

export type InvitationContent = {
  sections: Record<string, InvitationSectionContent>
  menu: EventMenuItem[]
  people: Array<{
    name: string
    role: string
    bio: string
    imageUrl?: string
    methodLabel?: string
    method?: string
    quote?: string
  }>
}

const defaults: Record<string, InvitationSectionContent> = {
  welcome: {
    title: "¿Cuándo fue la última vez que realmente saboreaste tu vida?",
    subtitle: "El tiempo también se saborea",
    body: "Entre pendientes y responsabilidades, a veces olvidamos disfrutar estar vivos. Antes de que termine el año, haz una pausa para honrar lo vivido, liberar lo que pesa, abrirte a recibir y volver a saborear la vida.",
  },
  details: {
    title: "Una noche para volver al origen.",
    subtitle: "El encuentro",
    body: "Un espacio íntimo donde la naturaleza, el fuego y la mesa se encuentran.",
  },
  experience: {
    title: "De la tierra al renacer.",
    subtitle: "Un recorrido sensorial",
    body: "Cada elemento de la velada ha sido elegido para invitarte a sentir. Un recorrido de tierra, fuego, sabores y transformación.",
  },
  itinerary: {
    title: "Un viaje hacia el interior a través de los sentidos.",
    subtitle: "Itinerario ceremonial",
    body: "Honrar · Liberar · Recibir · Renacer",
  },
  space: {
    title: "Un lugar para volver al origen.",
    subtitle: "El espacio",
    body: "Una atmósfera íntima para contemplar, compartir y dejar que la experiencia suceda.",
  },
  guide: {
    title: "Alejandra Pavón",
    subtitle: "Terapeuta integral y coach de vida",
    body: "Acompaña procesos de transformación personal, emocional y espiritual. Es creadora del Método ALE: Acepta, Localiza y Elige.",
  },
  chef: {
    title: "Chef Abraham L. Delgado",
    subtitle: "Especialista en carnes, parrilla y cocina a la brasa",
    body: "Chef ejecutivo con experiencia en restaurantes, festivales, formación gastronómica y desarrollo de menús.",
  },
}

function mapSections(content: EventContent[]) {
  return content.reduce<Record<string, InvitationSectionContent>>((result, item) => {
    if (!item.section_key) return result
    result[item.section_key] = {
      title: item.title?.trim() || defaults[item.section_key]?.title || "",
      subtitle: item.subtitle?.trim() || defaults[item.section_key]?.subtitle || "",
      body: item.body?.trim() || defaults[item.section_key]?.body || "",
    }
    return result
  }, { ...defaults })
}

export function buildInvitationContent(event: PublicEvent | null): InvitationContent {
  const raizRenacer = event ? isRaizRenacerEvent(event.event.name, event.event.slug) : true
  const mappedSections = mapSections(event?.content || [])
  const sections = raizRenacer
    ? { ...mappedSections, guide: defaults.guide, chef: defaults.chef }
    : mappedSections
  const officialMenu: EventMenuItem[] = raizRenacerMenu.map((item, index) => ({
    id: `raiz-renacer-default-${index}`,
    event_id: event?.event.id || "",
    title: item.title,
    description: item.description,
    pairing: item.pairing,
    image_asset_id: null,
    sort_order: index + 1,
    is_visible: true,
  }))

  return {
    sections,
    menu: raizRenacer ? officialMenu : event?.menu || [],
    people: raizRenacer
      ? [
          {
            name: sections.guide.title,
            role: sections.guide.subtitle,
            bio: sections.guide.body,
            methodLabel: "CREADORA DEL MÉTODO ALE",
            method: "Acepta · Localiza · Elige",
            quote: "No se trata solo de cambiar lo que vives, sino de transformar la manera en que eliges vivirlo.",
          },
          {
            name: sections.chef.title,
            role: sections.chef.subtitle,
            bio: sections.chef.body,
            methodLabel: "COCINA DE AUTOR",
            method: "Fuego · Técnica · Sabor",
          },
        ]
      : [],
  }
}
