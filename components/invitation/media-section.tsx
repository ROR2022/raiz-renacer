import { Play } from "lucide-react"
import { useRef } from "react"

export function MediaSection({ videoUrl }: { videoUrl: string }) {
  const musicWasPlaying = useRef(false)

  const handlePlay = () => {
    const audio = document.querySelector<HTMLAudioElement>("#invitation-audio")
    musicWasPlaying.current = Boolean(audio && !audio.paused)
    window.dispatchEvent(new CustomEvent("invitation:video-play"))
  }

  const handleEnded = () => {
    window.dispatchEvent(new CustomEvent("invitation:video-ended", { detail: { resumeMusic: musicWasPlaying.current } }))
  }

  return (
    <section className="media-section section-pad" aria-labelledby="media-title">
      <div className="section-kicker"><span>02</span><span>UNA PAUSA PARA SENTIR</span></div>
      <div className="media-grid">
        <div>
          <span className="eyebrow">EL RITUAL</span>
          <h2 id="media-title">¿Qué estás esperando para comenzar a <em>disfrutar tu vida?</em></h2>
          <p>Una mesa preparada, una montaña al fondo y una noche para volver al presente.</p>
        </div>
        <div className="media-video-wrap">
          <video className="media-video" controls playsInline preload="none" poster="/recursos/WhatsApp%20Image%202026-11-27%20at%2012.19.14%20PM.jpeg" onPlay={handlePlay} onEnded={handleEnded}>
            <source src={videoUrl} type="video/mp4" />
            Tu navegador no puede reproducir este video.
          </video>
          <span className="media-hint"><Play size={12} /> Reproducir video</span>
        </div>
      </div>
    </section>
  )
}
