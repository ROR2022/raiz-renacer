import { ritualPhrases } from "./invitation-data"
import { GuestGreeting } from "./guest-greeting"
import type { InvitationGuest } from "./invitation-types"
import type { InvitationSectionContent } from "@/lib/events/invitation-content"

export function WelcomeSection({ guest, content }: { guest: InvitationGuest | null; content: InvitationSectionContent }) {
  return (
    <section className="welcome section-pad" id="bienvenida">
      <div className="section-kicker"><span>01</span><span>UNA INVITACIÓN A PAUSAR</span></div>
      <div className="welcome-grid">
        <div>
          <span className="eyebrow">{content.subtitle}</span>
          <h2>{content.title}</h2>
        </div>
        <div className="welcome-copy">
          <p>{content.body}</p>
          <div className="ritual-phrases">
            {ritualPhrases.map((phrase, index) => <div key={phrase}><span>0{index + 1}</span>{phrase}</div>)}
          </div>
        </div>
      </div>
      <GuestGreeting guest={guest} />
    </section>
  )
}
