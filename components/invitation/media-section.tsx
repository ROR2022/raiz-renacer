import { Maximize2, Pause, Play, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function MediaSection({ videoUrl }: { videoUrl: string }) {
  const musicWasPlaying = useRef(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const hideOverlayTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showOverlay, setShowOverlay] = useState(true)

  const handlePlay = () => {
    const audio = document.querySelector<HTMLAudioElement>("#invitation-audio")
    musicWasPlaying.current = Boolean(audio && !audio.paused)
    setIsPlaying(true)
    scheduleOverlayHide()
    window.dispatchEvent(new CustomEvent("invitation:video-play"))
  }

  const scheduleOverlayHide = () => {
    if (hideOverlayTimer.current) clearTimeout(hideOverlayTimer.current)
    setShowOverlay(true)
    if (isPlaying) {
      hideOverlayTimer.current = setTimeout(() => setShowOverlay(false), 1600)
    }
  }

  const handlePause = () => {
    setIsPlaying(false)
    setShowOverlay(true)
  }

  const handleEnded = () => {
    setIsPlaying(false)
    setShowOverlay(true)
    window.dispatchEvent(new CustomEvent("invitation:video-ended", { detail: { resumeMusic: musicWasPlaying.current } }))
    setIsOpen(false)
  }

  const openVideo = () => {
    setIsOpen(true)
    setShowOverlay(true)
  }

  const closeVideo = () => {
    videoRef.current?.pause()
    setIsOpen(false)
  }

  const toggleVideo = () => {
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      void videoRef.current.play()
    } else {
      videoRef.current.pause()
    }
  }

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeVideo()
    }
    document.addEventListener("keydown", handleKeyDown)
    document.body.style.overflow = "hidden"
    void videoRef.current?.play()
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
      if (hideOverlayTimer.current) clearTimeout(hideOverlayTimer.current)
    }
  }, [isOpen])

  return (
    <section className="media-section section-pad" aria-labelledby="media-title">
      <div className="section-kicker"><span>02</span><span>UNA PAUSA PARA SENTIR</span></div>
      <div className="media-grid">
        <div>
          <span className="eyebrow">EL RITUAL</span>
          <h2 id="media-title">¿Qué estás esperando para comenzar a <em>disfrutar tu vida?</em></h2>
          <p>Una mesa preparada, una montaña al fondo y una noche para volver al presente.</p>
        </div>
        <div className="media-video-wrap media-video-preview">
          <img className="media-video-poster" src="/recursos/WhatsApp%20Image%202026-11-27%20at%2012.19.14%20PM.jpeg" alt="" />
          <button type="button" className="media-hint" onClick={openVideo} aria-label="Reproducir video">
            <Play size={12} /> Reproducir video <Maximize2 size={12} />
          </button>
        </div>
      </div>
      {isOpen && <div className="video-modal" role="dialog" aria-modal="true" aria-label="Reproductor de video">
        <button type="button" className="video-modal-close" onClick={closeVideo} aria-label="Cerrar video"><X size={20} /></button>
        <div className="video-modal-content" onMouseMove={scheduleOverlayHide} onTouchStart={scheduleOverlayHide}>
          <video ref={videoRef} className="media-video-modal" controls playsInline autoPlay preload="auto" onPlay={handlePlay} onPause={handlePause} onEnded={handleEnded} onClick={toggleVideo}>
            <source src={videoUrl} type="video/mp4" />
            Tu navegador no puede reproducir este video.
          </video>
          {showOverlay && <button type="button" className="video-modal-toggle" onClick={toggleVideo} aria-label={isPlaying ? "Pausar video" : "Continuar video"}>
            {isPlaying ? <><Pause size={15} /> Pausar video</> : <><Play size={15} /> Continuar video</>}
          </button>}
        </div>
      </div>}
    </section>
  )
}
