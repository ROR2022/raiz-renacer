"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ArrowDown, ArrowUpRight, CalendarDays, Check, ChevronDown, Clock3, MapPin, Pause, Play, Volume2, VolumeX, UtensilsCrossed } from "lucide-react"
import type { GuestStatus } from "@/lib/guests"
type PublicGuest = Pick<PublicGuestRecord, "allowed_companions" | "public_token"> & { full_name: string; personal_message?: string | null; status: GuestStatus }
import { eventImages } from "@/lib/images"
import { submitPublicRsvp } from "@/lib/public-services"
import type { PublicEvent, PublicGuestRecord } from "@/lib/events/types"

const defaultMusicUrl = process.env.NEXT_PUBLIC_INVITATION_MUSIC_URL || "/music.mp3"
const businessWhatsappUrl = "https://wa.me/527777937484?text=Hola%2C%20quiero%20crear%20una%20experiencia%20digital%20para%20mi%20evento."

const menu = [
  { title: "De la tierra", description: "Hummus de habas verdes con tostadas de maíz criollo.", pairing: "Brote · Gin, pepino, limón y soda." },
  { title: "Del fuego al maíz", description: "Ravioli de hongos y pork belly con salsa de betabel ahumado.", pairing: "Tierra · Jerez fino y manzana verde." },
  { title: "Cordero o salmón glaseado", description: "Con puré de higo tatemado, queso feta y brotes de huerto.", pairing: "Fuego · Tequila blanco, jerez fino, toronja y granada." },
  { title: "Tarta de queso cremosa", description: "En hoja de tomatillo y chutney de dátil.", pairing: "Renacer · Espresso, Licor 43 y maíz tostado." },
]

function BackgroundMusicPlayer({ started, musicUrl }: { started: boolean; musicUrl?: string | null }) {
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
      audio.play().then(() => setPlaying(true)).catch(() => { setFailed(true); setPlaying(false) })
    } else audio.pause()
  }, [started, playing, muted])
  return <>
    <audio id="invitation-audio" loop preload="auto" src={musicUrl || defaultMusicUrl} onError={() => setFailed(true)} />
    {started && <div className="music-control" aria-label="Controles de música">
      <button type="button" aria-label={playing ? "Pausar música" : "Reproducir música"} onClick={() => { setFailed(false); setPlaying(!playing) }}>{playing ? <Pause size={15}/> : <Play size={15}/>}</button>
      <span className="music-state">{failed ? "Sin pista" : playing ? "En reproducción" : "Música"}</span>
      <button type="button" aria-label={muted ? "Activar sonido" : "Silenciar"} onClick={() => setMuted(!muted)}>{muted ? <VolumeX size={15}/> : <Volume2 size={15}/>}</button>
    </div>}
  </>
}

function EventCountdown({ targetDate }: { targetDate: string }) {
  const [remaining, setRemaining] = useState<number | null>(null)
  useEffect(() => {
    const update = () => setRemaining(Math.max(0, new Date(targetDate).getTime() - Date.now()))
    update()
    const timer = window.setInterval(update, 1000)
    return () => window.clearInterval(timer)
  }, [targetDate])
  if (remaining === null) return <div className="countdown" aria-label="Cuenta regresiva">{["Días", "Horas", "Minutos", "Segundos"].map(x => <div key={x}><b>—</b><span>{x}</span></div>)}</div>
  if (!remaining) return <p className="countdown-ended">La experiencia ha comenzado.</p>
  const units = [Math.floor(remaining / 86400000), Math.floor((remaining / 3600000) % 24), Math.floor((remaining / 60000) % 60), Math.floor((remaining / 1000) % 60)]
  return <div className="countdown" aria-label="Cuenta regresiva">{units.map((n, i) => <div key={i}><b>{String(n).padStart(2, "0")}</b><span>{["Días", "Horas", "Minutos", "Segundos"][i]}</span></div>)}</div>
}

function GuestGreeting({ guest }: { guest: PublicGuest | null }) {
  return guest ? <div className="guest-greeting"><span className="eyebrow">Una invitación para ti</span><p>{guest.full_name.split(" ")[0]}, esta experiencia fue creada para ti.</p><span className="guest-meta">Tu pase contempla {guest.allowed_companions + 1} {guest.allowed_companions === 0 ? "persona" : "personas"} · {guest.status === "confirmed" ? "Asistencia confirmada" : "Confirma tu lugar"}</span>{guest.personal_message && <blockquote>“{guest.personal_message}”</blockquote>}</div> : <div className="guest-greeting"><span className="eyebrow">Una pausa para volver a sentir</span><p>Un encuentro íntimo para cerrar el año con intención.</p></div>
}

export default function Invitation({ guest: initialGuest = null, event = null }: { guest?: PublicGuest | null; event?: PublicEvent | null }) {
  const [opened, setOpened] = useState(false)
  const [opening, setOpening] = useState(false)
  const guest = initialGuest
  const [locationRevealed, setLocationRevealed] = useState(false)
  const [rsvpState, setRsvpState] = useState<"idle" | "sending" | "success" | "error">("idle")
  const [rsvpConfirmed, setRsvpConfirmed] = useState(false)
  const [reservationLink, setReservationLink] = useState<string | null>(null)
  const [dishOpen, setDishOpen] = useState<number | null>(null)
  const eventName = event?.event.name || "Raíz & Renacer"
  const eventSubtitle = event?.event.subtitle || "Alquimia de los sentidos"
  const eventLocation = event?.event.location_label || "Ubicación secreta · Tepoztlán, Morelos"
  const eventDate = event?.event.event_date || "2026-12-19T19:00:00-06:00"
  const eventPrice = event?.event.price ? `$${event.event.price.toLocaleString("es-MX")} MXN` : "$2,500 MXN"
  const whatsappDisplay = event?.settings?.whatsapp_phone?.trim() || ""
  const whatsappPhone = whatsappDisplay.replace(/\D/g, "")
  const openInvitation = () => {
    if (opening || opened) return
    setOpening(true)
    const audio = document.querySelector<HTMLAudioElement>("#invitation-audio")
    if (audio && (event?.settings?.music_url || defaultMusicUrl)) audio.play().catch(() => {})
    window.setTimeout(() => { setOpened(true); setOpening(false) }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 150 : 1450)
  }
  async function handleRsvp(formData: FormData) {
    setRsvpState("sending")
    try { const attending = String(formData.get("attending")); const result = await submitPublicRsvp({ eventSlug: event?.event.slug, name: String(formData.get("name")), contact: String(formData.get("contact")), attending, companions: Number(formData.get("companions")), dietary: String(formData.get("dietary")), comments: String(formData.get("comments")), token: guest?.public_token }); setRsvpConfirmed(attending === "yes"); setReservationLink(result.invitationToken ? event?.event.slug ? `/evento/${event.event.slug}/invitacion/${result.invitationToken}` : `/invitacion/${result.invitationToken}` : null); setRsvpState("success") }
    catch { setRsvpState("error") }
  }
  return <main className="invitation-shell">
    <BackgroundMusicPlayer started={opened} musicUrl={event?.settings?.music_url}/>
    {!opened && <section className={`envelope-screen ${opening ? "is-opening" : ""}`} aria-label="Invitación cerrada">
      <div className="intro-grain" />
      <div className="branch branch-left" aria-hidden="true"><span className="text-mark">✳︎</span></div><div className="branch branch-right" aria-hidden="true"><span className="text-mark">✳︎</span></div>
      <div className="envelope-wrap"><div className="envelope-card"><div className="envelope-topline">MISTIK SOCIETY <span>·</span> TE INVITA</div><div className="envelope-title">Raíz <i>&</i><br/>Renacer</div><p>ALQUIMIA DE LOS SENTIDOS</p>{guest && <div className="envelope-recipient"><span>INVITACIÓN PERSONALIZADA PARA</span><strong>{guest.full_name}</strong></div>}<div className="seal" aria-hidden="true">M<span className="text-mark">✳︎</span></div></div><div className="envelope-flap" /></div>
      <div className="intro-footer"><span>19 · XII · 2026</span><button className="open-button" onClick={openInvitation} disabled={opening}>{opening ? "Preparando tu experiencia…" : "Abrir invitación"}<ArrowUpRight size={15}/></button><span>TEPOZTLÁN, MORELOS</span></div>
    </section>}
    {opened && <div className="public-content">
      <header className="site-nav"><a href="#inicio" className="brand-mark">M<span className="text-mark">✳︎</span></a><a href="#detalles">La experiencia</a><a className="nav-cta" href="#confirmacion">Reservar mi lugar <ArrowUpRight size={14}/></a></header>
      <section className="hero" id="inicio"><Image src={eventImages.heroImage} alt="Mesa de cena iluminada por velas en un jardín de montaña" fill priority className="hero-image" sizes="100vw"/><div className="hero-overlay"/><div className="hero-content"><span className="eyebrow hero-date">19 DE DICIEMBRE DE 2026 <i>·</i> {eventLocation.replace("Ubicación secreta · ", "")}</span><h1>{eventName}<span className="hero-period">.</span></h1><p className="hero-subtitle">{eventSubtitle}</p><div className="hero-rule"/><p className="hero-caption">Cena de cuatro tiempos <span>·</span> Ritual de cierre</p><a href="#bienvenida" className="scroll-link">Descubre la experiencia <ArrowDown size={15}/></a></div><span className="hero-index">01 — 06</span></section>
      <section className="welcome section-pad" id="bienvenida"><div className="section-kicker"><span>01</span><span>UNA INVITACIÓN A PAUSAR</span></div><div className="welcome-grid"><div><span className="eyebrow">El tiempo también se saborea</span><h2>¿Cuándo fue la última vez que realmente <em>saboreaste</em> tu vida?</h2></div><div className="welcome-copy"><p>Entre pendientes y responsabilidades, a veces olvidamos disfrutar estar vivos. Antes de que termine el año, haz una pausa para honrar lo vivido, liberar lo que pesa, abrirte a recibir y volver a saborear la vida.</p><div className="ritual-phrases">{["Honrar lo vivido.","Liberar lo que pesa.","Abrirte a recibir.","Volver a saborear la vida."].map((x,i)=><div key={x}><span>0{i+1}</span>{x}</div>)}</div></div></div><GuestGreeting guest={guest}/></section>
      <section className="event-details section-pad" id="detalles"><div className="section-kicker"><span>02</span><span>EL ENCUENTRO</span></div><div className="details-heading"><h2>Una noche para<br/><em>volver al origen.</em></h2><p>Un espacio íntimo donde la naturaleza, el fuego y la mesa se encuentran.</p></div><div className="details-grid"><article><CalendarDays/><span>FECHA</span><strong>19 de diciembre<br/>de 2026</strong></article><article><MapPin/><span>DESTINO</span><strong>{locationRevealed ? eventLocation.replace("Ubicación secreta · ", "") : "Ubicación secreta"}</strong>{!locationRevealed && <button disabled={guest?.status !== "confirmed" && !(rsvpState === "success" && rsvpConfirmed)} onClick={()=>setLocationRevealed(true)} aria-describedby="location-privacy">Revelar ubicación <ArrowUpRight size={13}/></button>}{!locationRevealed && guest?.status !== "confirmed" && !(rsvpState === "success" && rsvpConfirmed) && <span id="location-privacy" className="sr-only">Confirma tu asistencia para revelar la ubicación.</span>}</article><article><UtensilsCrossed/><span>LA EXPERIENCIA</span><strong>Cena de cuatro tiempos</strong></article><article><Clock3/><span>EL RITUAL</span><strong>Ritual de cierre</strong></article></div><div className="details-bottom"><span>{eventPrice} <small>por persona</small></span><span>Cupo limitado · Reserva necesaria</span></div><div className="countdown-wrap"><span className="eyebrow">La noche que nos reúne</span><EventCountdown targetDate={eventDate}/></div></section>
      <section className="experience section-pad"><div className="section-kicker"><span>03</span><span>UN RECORRIDO SENSORIAL</span></div><div className="experience-intro"><h2>De la tierra<br/>al <em>renacer.</em></h2><p>Cada elemento de la velada ha sido elegido para invitarte a sentir. Un recorrido de tierra, fuego, sabores y transformación.</p></div><div className="element-grid">{[{n:"I",t:"Tierra",d:"Volver a lo esencial, reconocer aquello que nos sostiene."},{n:"II",t:"Fuego",d:"Dejar que la llama transforme lo que ya cumplió su ciclo."},{n:"III",t:"Sentidos",d:"Habitar el presente a través del aroma, el sabor y la textura."},{n:"IV",t:"Renacer",d:"Abrir espacio para lo nuevo, con intención y ligereza."}].map((x,i)=><article key={x.t} className="element-card"><span>{x.n}</span><div className={`element-art art-${i+1}`} aria-hidden="true"/><h3>{x.t}</h3><p>{x.d}</p></article>)}</div></section>
      <section className="people-section section-pad"><div className="section-kicker"><span>04</span><span>QUIENES GUÍAN LA NOCHE</span></div><div className="people-grid"><article className="guide-card"><div className="portrait portrait-guide" role="img" aria-label="Retrato editorial de Alejandra Pavón" style={{ backgroundImage: `linear-gradient(0deg,#1b120f 0%,transparent 70%),url(${eventImages.alejandraImage})` }}/><div className="people-info"><span className="eyebrow">GUÍA DE LA CEREMONIA</span><h2>Alejandra<br/><em>Pavón</em></h2><p>Guía de ceremonias holísticas, terapeuta integral y coach de vida.</p><span className="method-label">CREADORA DEL MÉTODO ALE</span><div className="method-steps"><span><b>01</b>Acepta</span><span><b>02</b>Localiza</span><span><b>03</b>Elige</span></div></div></article><article className="chef-card"><div className="chef-image" role="img" aria-label="Cocina a la brasa con ingredientes de temporada" style={{ backgroundImage: `linear-gradient(0deg,#17100df5 2%,transparent 80%),url(${eventImages.chefImage})` }}/><div className="chef-info"><span className="eyebrow">EL ARTE DEL FUEGO</span><h2>Chef <em>Tlatoli</em></h2><p>Especialista en cocina a la brasa, parrilla y cortes finos.</p><span className="chef-stamp">COCINA<br/>DE AUTOR</span></div></article></div></section>
      <section className="menu-section section-pad"><div className="section-kicker"><span>05</span><span>EL MENÚ · UNA HISTORIA EN CUATRO TIEMPOS</span></div><div className="menu-heading"><h2>Sabores que<br/><em>cuentan historias.</em></h2><p>Un diálogo entre el fuego, la tierra y la memoria.</p></div><div className="menu-list">{menu.map((dish,i)=><article className={`menu-item ${dishOpen===i?"active":""}`} key={dish.title}><button className="menu-toggle" aria-expanded={dishOpen===i} onClick={()=>setDishOpen(dishOpen===i?null:i)}><span className="menu-number">0{i+1}</span><span className="menu-title">{dish.title}</span><span className="menu-plus"><ChevronDown size={17}/></span></button>{dishOpen===i&&<div className="menu-detail"><div className="dish-image" style={{backgroundImage:`url(${eventImages.menuImages[i]})`}} role="img" aria-label={`Presentación de ${dish.title}`}/><div><p>{dish.description}</p><span className="eyebrow">MARIDAJE</span><p className="pairing">{dish.pairing}</p></div></div>}</article>)}</div></section>
      <section className="rsvp-section section-pad" id="confirmacion"><div className="rsvp-art"/><div className="rsvp-inner"><div className="section-kicker"><span>06</span><span>GUARDA TU LUGAR</span></div><span className="eyebrow">Una mesa. Una noche. Un nuevo comienzo.</span><h2>¿Te gustaría<br/><em>vivirlo?</em></h2><p className="rsvp-note">Nos encantará compartir esta noche contigo.</p>{guest?.status==="confirmed" ? <div className="form-message success"><Check/>Tu asistencia está confirmada. Gracias por ser parte.</div> : rsvpState==="success" ? <div className="form-message success"><Check/>Tu solicitud quedó registrada. Te contactaremos para confirmar el pago.{reservationLink && <a href={reservationLink}>Ver mi invitación</a>}</div> : <form action={handleRsvp} className="rsvp-form"><div className="form-row"><label>Nombre<input name="name" required defaultValue={guest?.full_name || ""} placeholder="Tu nombre completo"/></label><label>Teléfono o correo<input name="contact" required placeholder="¿Cómo te contactamos?"/></label></div><div className="form-row"><label>¿Asistirás?<select name="attending" defaultValue="yes"><option value="yes">Sí, ahí estaré</option><option value="no">Esta vez no podré</option></select></label><label>Acompañantes<select name="companions" defaultValue="0">{Array.from({length:(guest?.allowed_companions ?? 4)+1},(_,i)=><option key={i} value={i}>{i}</option>)}</select></label></div><label>Restricciones alimentarias<input name="dietary" placeholder="Alergias o preferencias (opcional)"/></label><label>Algo más que quieras compartir<textarea name="comments" rows={3} placeholder="Tu mensaje (opcional)"/></label><button className="gold-button" disabled={rsvpState==="sending"}>{rsvpState==="sending"?"Enviando…":"Confirmar asistencia"}<ArrowUpRight size={15}/></button>{rsvpState==="error"&&<p className="form-message error" role="alert">No pudimos guardar tu respuesta. Inténtalo nuevamente.</p>}</form>}<div className="rsvp-links">{whatsappPhone && <a href={`https://wa.me/${whatsappPhone}`} target="_blank" rel="noreferrer">Escribir por WhatsApp <ArrowUpRight size={14}/></a>}{guest?.public_token && (guest.status === "confirmed" || (rsvpState === "success" && rsvpConfirmed)) && <a href={event?.event.slug ? `/evento/${event.event.slug}/pase/${guest.public_token}` : `/pase/${guest.public_token}`}>Ver mi pase <ArrowUpRight size={14}/></a>}</div></div></section>
      <section className="business-cta section-pad"><div className="business-cta-inner"><span className="eyebrow">¿Tienes un evento especial?</span><h2>Creamos experiencias<br/><em>que dejan huella.</em></h2><p>Diseñamos invitaciones digitales inmersivas, modernas y personalizadas para que tus invitados vivan algo inolvidable desde el primer momento.</p><a className="gold-button" href={businessWhatsappUrl} target="_blank" rel="noreferrer">Crear mi experiencia digital <ArrowUpRight size={15}/></a></div></section>
      <footer className="site-footer"><div className="footer-top"><a href="#inicio" className="footer-title">Volver a saborear<br/><em>la vida.</em></a><div className="footer-contact">{whatsappPhone && <a href={`tel:+${whatsappPhone}`}>{whatsappDisplay}</a>}<a href="mailto:mistiksociety@gmail.com">mistiksociety@gmail.com</a><a href="https://instagram.com/mistik_experience" target="_blank" rel="noreferrer">@mistik_experience <ArrowUpRight size={13}/></a></div></div><div className="footer-bottom"><span>MISTIK SOCIETY · 2026</span><span>HECHO CON INTENCIÓN</span><a href="/admin/login">Acceso administrativo</a></div></footer>
      {whatsappPhone && <a className="whatsapp-float" href={`https://wa.me/${whatsappPhone}`} aria-label="Escribir a Mistik Society por WhatsApp" target="_blank" rel="noreferrer">WA</a>}
    </div>}
  </main>
}
