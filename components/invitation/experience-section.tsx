import { experienceElements } from "./invitation-data"

export function ExperienceSection() {
  return (
    <section className="experience section-pad">
      <div className="section-kicker"><span>03</span><span>UN RECORRIDO SENSORIAL</span></div>
      <div className="experience-intro">
        <h2>De la tierra<br />al <em>renacer.</em></h2>
        <p>Cada elemento de la velada ha sido elegido para invitarte a sentir. Un recorrido de tierra, fuego, sabores y transformación.</p>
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
