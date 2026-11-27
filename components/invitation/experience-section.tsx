import { experienceElements } from "./invitation-data"
import type { InvitationSectionContent } from "@/lib/events/invitation-content"

export function ExperienceSection({ content, imageUrl }: { content: InvitationSectionContent; imageUrl?: string }) {
  return (
    <section className="experience section-pad">
      <div className="section-kicker"><span>03</span><span>UN RECORRIDO SENSORIAL</span></div>
      <div className="experience-intro">
        <div><h2>{content.title}</h2><p>{content.body}</p></div>
        {imageUrl && <img className="experience-poster" src={imageUrl} alt="Los cuatro conceptos de la experiencia Raíz y Renacer" loading="lazy" />}
      </div>
      <div className="element-grid">
        {experienceElements.map((element, index) => (
          <article key={element.t} className="element-card">
            <span>{element.n}</span>
            <div className={`element-art art-${index + 1}`} aria-hidden="true" />
            <h3>{element.t}</h3>
            <p>{element.d}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
