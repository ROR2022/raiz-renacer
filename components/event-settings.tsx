"use client"

import { useEffect, useState } from "react"
import { Check, Save } from "lucide-react"
import { createSupabaseBrowserClient } from "@/lib/supabase/browser"

type EventOption = {
  id: string
  slug: string
  name: string
  status: string
}

type EventSettingsForm = {
  whatsappPhone: string
}

const defaultSettings: EventSettingsForm = { whatsappPhone: "" }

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
        .select("id, slug, name, status")
        .order("event_date", { ascending: false })

      if (queryError) {
        setError(`No se pudieron cargar los eventos: ${queryError.message}`)
        setLoading(false)
        return
      }

      const availableEvents = (data ?? []) as EventOption[]
      setEvents(availableEvents)
      setSelectedEventId(availableEvents[0]?.id ?? "")
      setLoading(false)
    }

    void loadEvents()
  }, [])

  useEffect(() => {
    if (!selectedEventId) {
      setForm(defaultSettings)
      return
    }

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
      setForm({ whatsappPhone: settings?.whatsapp_phone ?? "" })
    }

    void loadSettings()
  }, [selectedEventId])

  async function saveSettings() {
    if (!selectedEventId) return

    setSaving(true)
    setNotice("")
    setError("")
    const phone = form.whatsappPhone.trim() || null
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

    setForm({ whatsappPhone: phone ?? "" })
    setNotice("Número de WhatsApp guardado para este evento.")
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
        <label>Número de WhatsApp
          <input
            type="tel"
            value={form.whatsappPhone}
            onChange={event => setForm({ whatsappPhone: event.target.value })}
            placeholder="+52 55 0000 0000"
            autoComplete="tel"
          />
        </label>
        <p className="admin-subtitle">Este número se utilizará únicamente en la invitación pública del evento seleccionado.</p>
        <button type="button" className="admin-action" onClick={saveSettings} disabled={saving}>
          {saving ? "Guardando…" : "Guardar número"} {saving ? <Save size={14}/> : <Check size={14}/>}
        </button>
      </div>
      {notice && <div className="admin-notice">{notice}</div>}
      {error && <div className="admin-notice" role="alert">{error}</div>}
    </>}
  </div>
}
