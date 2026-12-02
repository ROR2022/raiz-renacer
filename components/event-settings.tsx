"use client"

import { useEffect, useState } from "react"
import { Check, Save } from "lucide-react"
import { createSupabaseBrowserClient } from "@/lib/supabase/browser"

type EventOption = {
  id: string
  slug: string
  name: string
  status: string
  event_date: string
}

type EventSettingsForm = {
  whatsappPhone: string
  eventDate: string
}

const eventTimeZone = "America/Mexico_City"
const defaultSettings: EventSettingsForm = { whatsappPhone: "", eventDate: "" }

function getTimeZoneParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: eventTimeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date)

  return Object.fromEntries(parts.filter(part => part.type !== "literal").map(part => [part.type, part.value])) as Record<string, string>
}

function toDateTimeLocal(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ""
  const parts = getTimeZoneParts(date)
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`
}

function fromDateTimeLocal(value: string) {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/)
  if (!match) return null

  const [, year, month, day, hour, minute] = match
  const localAsUtc = Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute))
  const offsetSample = new Date(localAsUtc)
  const offsetParts = getTimeZoneParts(offsetSample)
  const offsetAsUtc = Date.UTC(
    Number(offsetParts.year),
    Number(offsetParts.month) - 1,
    Number(offsetParts.day),
    Number(offsetParts.hour),
    Number(offsetParts.minute),
    Number(offsetParts.second),
  )

  return new Date(localAsUtc - (offsetAsUtc - localAsUtc)).toISOString()
}

export function EventSettingsAdmin() {
  const [events, setEvents] = useState<EventOption[]>([])
  const [selectedEventId, setSelectedEventId] = useState("")
  const [form, setForm] = useState<EventSettingsForm>(defaultSettings)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    async function loadEvents() {
      const { data, error: queryError } = await createSupabaseBrowserClient()
        .from("events")
        .select("id, slug, name, status, event_date")
        .order("event_date", { ascending: false })

      if (queryError) {
        setError(`No se pudieron cargar los eventos: ${queryError.message}`)
        setLoading(false)
        return
      }

      const availableEvents = (data ?? []) as EventOption[]
      setEvents(availableEvents)
      setSelectedEventId(availableEvents[0]?.id ?? "")
      setForm({
        whatsappPhone: "",
        eventDate: availableEvents[0]?.event_date ? toDateTimeLocal(availableEvents[0].event_date) : "",
      })
      setLoading(false)
    }

    void loadEvents()
  }, [])

  useEffect(() => {
    if (!selectedEventId) {
      setForm(defaultSettings)
      return
    }

    const selectedEvent = events.find(event => event.id === selectedEventId)
    setForm(current => ({
      ...current,
      eventDate: selectedEvent?.event_date ? toDateTimeLocal(selectedEvent.event_date) : "",
    }))

    async function loadSettings() {
      setNotice("")
      setError("")
      const { data, error: queryError } = await createSupabaseBrowserClient()
        .from("event_settings")
        .select("whatsapp_phone")
        .eq("event_id", selectedEventId)
        .maybeSingle()

      if (queryError) {
        setError(`No se pudo cargar la configuración: ${queryError.message}`)
        return
      }

      const settings = data as { whatsapp_phone: string | null } | null
      setForm(current => ({ ...current, whatsappPhone: settings?.whatsapp_phone ?? "" }))
    }

    void loadSettings()
  }, [events, selectedEventId])

  async function saveSettings() {
    if (!selectedEventId) return

    setSaving(true)
    setNotice("")
    setError("")
    const phone = form.whatsappPhone.trim() || null
    const eventDate = fromDateTimeLocal(form.eventDate)
    if (!eventDate) {
      setError("Indica una fecha y hora válidas para el inicio del evento.")
      setSaving(false)
      return
    }

    const client = createSupabaseBrowserClient()
    const { data: existing, error: existingError } = await client
      .from("event_settings")
      .select("id")
      .eq("event_id", selectedEventId)
      .maybeSingle()

    if (existingError) {
      setError(`No se pudo validar la configuración: ${existingError.message}`)
      setSaving(false)
      return
    }

    const existingSettings = existing as { id: string } | null
    const result = existingSettings
      ? await client.from("event_settings").update({ whatsapp_phone: phone }).eq("id", existingSettings.id)
      : await client.from("event_settings").insert({
          event_id: selectedEventId,
          whatsapp_phone: phone,
          primary_color: "#c79a5b",
          secondary_color: "#1b120f",
          accent_color: "#c79a5b",
          background_color: "#100b09",
          text_color: "#f4eadb",
          show_countdown: true,
          show_location: true,
          location_reveal_requires_rsvp: true,
        })

    if (result.error) {
      setError(`No se pudo guardar el número de WhatsApp: ${result.error.message}`)
      setSaving(false)
      return
    }

    const { error: eventError } = await client
      .from("events")
      .update({ event_date: eventDate })
      .eq("id", selectedEventId)

    if (eventError) {
      setError(`No se pudo guardar la fecha del evento: ${eventError.message}`)
      setSaving(false)
      return
    }

    setEvents(current => current.map(event => event.id === selectedEventId ? { ...event, event_date: eventDate } : event))
    setForm(current => ({ ...current, whatsappPhone: phone ?? "", eventDate: form.eventDate }))
    setNotice("Cambios del evento guardados.")
    setSaving(false)
  }

  if (loading) return <div className="admin-card">Cargando eventos…</div>

  return <div>
    <div className="admin-topline">
      <span>CONFIGURACIÓN / EVENTOS</span>
    </div>
    <h1>Configuración del evento</h1>
    <p className="admin-subtitle">Cada evento conserva su propio número de WhatsApp.</p>
    {events.length === 0 ? <div className="admin-card">No hay eventos disponibles para configurar.</div> : <>
      <div className="admin-card admin-form">
        <label>Evento
          <select value={selectedEventId} onChange={event => setSelectedEventId(event.target.value)}>
            {events.map(event => <option key={event.id} value={event.id}>{event.name} · {event.slug} · {event.status}</option>)}
          </select>
        </label>
        <label>Fecha y hora de inicio
          <input
            type="datetime-local"
            value={form.eventDate}
            onChange={event => setForm(current => ({ ...current, eventDate: event.target.value }))}
            required
          />
        </label>
        <label>Número de WhatsApp
          <input
            type="tel"
            value={form.whatsappPhone}
            onChange={event => setForm(current => ({ ...current, whatsappPhone: event.target.value }))}
            placeholder="+52 55 0000 0000"
            autoComplete="tel"
          />
        </label>
        <p className="admin-subtitle">Este número se utilizará únicamente en la invitación pública del evento seleccionado.</p>
        <button type="button" className="admin-action" onClick={saveSettings} disabled={saving}>
          {saving ? "Guardando…" : "Guardar cambios"} {saving ? <Save size={14}/> : <Check size={14}/>}
        </button>
      </div>
      {notice && <div className="admin-notice">{notice}</div>}
      {error && <div className="admin-notice" role="alert">{error}</div>}
    </>}
  </div>
}
