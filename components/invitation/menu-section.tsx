import { ChevronDown, ArrowUpRight } from "lucide-react"
import Image from "next/image"
import { menu } from "./invitation-data"
import type { EventMenuItem } from "@/lib/events/types"
import { raizRenacerAssets } from "@/lib/events/raiz-renacer-assets"

export function MenuSection({ dishOpen, onToggle, items, menuImage }: { dishOpen: number | null; onToggle: (index: number) => void; items?: EventMenuItem[]; menuImage?: string }) {
  const dishes = items?.length ? items : menu.map((item, index) => ({
    id: `default-${index}`,
    event_id: "",
    title: item.title,
    description: item.description,
    pairing: item.pairing,
    image_asset_id: null,
    sort_order: index,
    is_visible: true,
  }))

  return (
    <section className="menu-section section-pad">
      <div className="section-kicker"><span>05</span><span>EL MENÚ · UNA HISTORIA EN CUATRO TIEMPOS</span></div>
      <div className="menu-heading">
        <h2>Sabores que<br /><em>cuentan historias.</em></h2>
        <p>Un diálogo entre el fuego, la tierra y la memoria.</p>
      </div>
      <div className="menu-list">
        {dishes.map((dish, index) => (
          <article className={`menu-item ${dishOpen === index ? "active" : ""}`} key={dish.title}>
            <button className="menu-toggle" aria-expanded={dishOpen === index} onClick={() => onToggle(dishOpen === index ? -1 : index)}>
              <span className="menu-number">0{index + 1}</span>
              <span className="menu-title">{dish.title}</span>
              <span className="menu-plus"><ChevronDown size={17} /></span>
            </button>
            {dishOpen === index && (
              <div className="menu-detail">
                <div className="dish-image" style={{ backgroundImage: `url(${raizRenacerAssets.menu[index] || raizRenacerAssets.menu[0]})` }} role="img" aria-label={`Presentación de ${dish.title}`} />
                <div>
                  <p>{dish.description}</p>
                  <span className="eyebrow">MARIDAJE</span>
                  <p className="pairing">{dish.pairing}</p>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
      {menuImage && (
        <a className="menu-poster" href={menuImage} target="_blank" rel="noreferrer" aria-label="Abrir menú y maridaje completo">
          <Image src={menuImage} alt="Menú y maridaje de la cena ceremonial Raíz y Renacer" fill sizes="(max-width: 800px) 100vw, 70vw" />
          <span>Ver menú y maridaje completo <ArrowUpRight size={14} /></span>
        </a>
      )}
    </section>
  )
}
