import { useEffect, useRef, useState } from "react"
import { Pause, Play, Volume2, VolumeX } from "lucide-react"
import { defaultMusicUrl } from "./invitation-data"

export function BackgroundMusicPlayer({ started, musicUrl }: { started: boolean; musicUrl?: string | null }) {
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [failed, setFailed] = useState(false)
  const firstPlayback = useRef(true)

  useEffect(() => {
    if (!started) return
    const audio = document.querySelector<HTMLAudioElement>("#invitation-audio")
    if (!audio) return
    audio.muted = muted
    if (playing || firstPlayback.current) {
      firstPlayback.current = false
      audio.play().then(() => setPlaying(true)).catch(() => {
        setFailed(true)
        setPlaying(false)
      })
    } else {
      audio.pause()
    }
  }, [started, playing, muted])

  useEffect(() => {
    const audio = document.querySelector<HTMLAudioElement>("#invitation-audio")
    if (!audio) return

    const pauseForVideo = () => {
      audio.pause()
      setPlaying(false)
    }
    const resumeAfterVideo = (event: Event) => {
      const resumeMusic = (event as CustomEvent<{ resumeMusic?: boolean }>).detail?.resumeMusic
      if (!resumeMusic) return
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    }

    window.addEventListener("invitation:video-play", pauseForVideo)
    window.addEventListener("invitation:video-ended", resumeAfterVideo)
    return () => {
      window.removeEventListener("invitation:video-play", pauseForVideo)
      window.removeEventListener("invitation:video-ended", resumeAfterVideo)
    }
  }, [])

  return (
    <>
      <audio
        id="invitation-audio"
        loop
        preload="auto"
        src={musicUrl || defaultMusicUrl}
        onError={() => setFailed(true)}
      />
      {started && (
        <div className="music-control" aria-label="Controles de música">
          <button type="button" aria-label={playing ? "Pausar música" : "Reproducir música"} onClick={() => {
            setFailed(false)
            setPlaying(!playing)
          }}>
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
          <span className="music-state">{failed ? "Sin pista" : playing ? "En reproducción" : "Música"}</span>
          <button type="button" aria-label={muted ? "Activar sonido" : "Silenciar"} onClick={() => setMuted(!muted)}>
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
        </div>
      )}
    </>
  )
}
