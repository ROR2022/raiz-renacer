import { eventImages } from "@/lib/images"

export function PeopleSection() {
  return (
    <section className="people-section section-pad">
      <div className="section-kicker"><span>04</span><span>QUIENES GUÍAN LA NOCHE</span></div>
      <div className="people-grid">
        <article className="guide-card">
          <div className="portrait portrait-guide" role="img" aria-label="Retrato editorial de Alejandra Pavón" style={{ backgroundImage: `linear-gradient(0deg,#1b120f 0%,transparent 70%),url(${eventImages.alejandraImage})` }} />
          <div className="people-info">
            <span className="eyebrow">GUÍA DE LA CEREMONIA</span>
            <h2>Alejandra<br /><em>Pavón</em></h2>
            <p>Guía de ceremonias holísticas, terapeuta integral y coach de vida.</p>
            <span className="method-label">CREADORA DEL MÉTODO ALE</span>
            <div className="method-steps"><span><b>01</b>Acepta</span><span><b>02</b>Localiza</span><span><b>03</b>Elige</span></div>
          </div>
        </article>
        <article className="chef-card">
          <div className="chef-image" role="img" aria-label="Cocina a la brasa con ingredientes de temporada" style={{ backgroundImage: `linear-gradient(0deg,#17100df5 2%,transparent 80%),url(${eventImages.chefImage})` }} />
          <div className="chef-info">
            <span className="eyebrow">EL ARTE DEL FUEGO</span>
            <h2>Chef <em>Tlatoli</em></h2>
            <p>Especialista en cocina a la brasa, parrilla y cortes finos.</p>
            <span className="chef-stamp">COCINA<br />DE AUTOR</span>
          </div>
        </article>
      </div>
    </section>
  )
}
