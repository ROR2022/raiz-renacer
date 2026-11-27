import { ritualPhrases } from "./invitation-data"
import { GuestGreeting } from "./guest-greeting"
import type { InvitationGuest } from "./invitation-types"

export function WelcomeSection({ guest }: { guest: InvitationGuest | null }) {
  return (
    <section className="welcome section-pad" id="bienvenida">
      <div className="section-kicker"><span>01</span><span>UNA INVITACIÓN A PAUSAR</span></div>
      <div className="welcome-grid">
        <div>
          <span className="eyebrow">El tiempo también se saborea</span>
          <h2>¿Cuándo fue la última vez que realmente <em>saboreaste</em> tu vida?</h2>
        </div>
        <div className="welcome-copy">
          <p>Entre pendientes y responsabilidades, a veces olvidamos disfrutar estar vivos. Antes de que termine el año, haz una pausa para honrar lo vivido, liberar lo que pesa, abrirte a recibir y volver a saborear la vida.</p>
          <div className="ritual-phrases">
            {ritualPhrases.map((phrase, index) => <div key={phrase}><span>0{index + 1}</span>{phrase}</div>)}
          </div>
        </div>
      </div>
      <GuestGreeting guest={guest} />
    </section>
  )
}
