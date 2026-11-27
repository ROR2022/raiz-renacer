import { raizRenacerAssets } from "@/lib/events/raiz-renacer-assets"

export function PeopleSection({ people }: { people: Array<{ name: string; role: string; bio: string; imageUrl?: string; methodLabel?: string; method?: string; quote?: string }> }) {
  const guide = people[0]
  const chef = people[1]
  return (
    <section className="people-section section-pad">
      <div className="section-kicker"><span>04</span><span>QUIENES GUÍAN LA NOCHE</span></div>
      <div className="people-grid">
        <article className="guide-card">
          <div className="portrait portrait-guide" role="img" aria-label={`Retrato editorial de ${guide?.name || "la guía de la ceremonia"}`} style={{ backgroundImage: `linear-gradient(0deg,#1b120f 0%,transparent 70%),url(${guide?.imageUrl || raizRenacerAssets.people.alejandra})` }} />
          <div className="people-info">
            <span className="eyebrow">GUÍA DE LA CEREMONIA</span>
            <h2>{guide?.name?.split(" ").slice(0, -1).join(" ")}<br /><em>{guide?.name?.split(" ").at(-1)}</em></h2>
            <p>{guide?.role}</p>
            <p className="people-bio">{guide?.bio}</p>
            <span className="method-label">{guide?.methodLabel}</span>
            <div className="method-steps">{(guide?.method || "Acepta · Localiza · Elige").split(" · ").map((step, index) => <span key={step}><b>0{index + 1}</b>{step}</span>)}</div>
            {guide?.quote && <blockquote className="people-quote">“{guide.quote}”</blockquote>}
          </div>
        </article>
        <article className="chef-card">
          <div className="chef-image" role="img" aria-label={`Retrato de ${chef?.name || "el chef ejecutivo"}`} style={{ backgroundImage: `linear-gradient(0deg,#17100df5 2%,transparent 80%),url(${chef?.imageUrl || raizRenacerAssets.people.chef})` }} />
          <div className="chef-info">
            <span className="eyebrow">EL ARTE DEL FUEGO</span>
            <h2>Chef <em>{chef?.name?.replace(/^Chef /, "") || "Tlatoli"}</em></h2>
            <p>{chef?.role}</p>
            <p className="people-bio">{chef?.bio}</p>
            <span className="chef-stamp">{chef?.methodLabel || "COCINA DE AUTOR"}</span>
          </div>
        </article>
      </div>
    </section>
  )
}
