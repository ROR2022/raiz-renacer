import { useEffect, useState } from "react"

export function EventCountdown({ targetDate }: { targetDate: string }) {
  const [remaining, setRemaining] = useState<number | null>(null)

  useEffect(() => {
    const update = () => setRemaining(Math.max(0, new Date(targetDate).getTime() - Date.now()))
    update()
    const timer = window.setInterval(update, 1000)
    return () => window.clearInterval(timer)
  }, [targetDate])

  if (remaining === null) {
    return (
      <div className="countdown" aria-label="Cuenta regresiva">
        {["Días", "Horas", "Minutos", "Segundos"].map(label => (
          <div key={label}><b>—</b><span>{label}</span></div>
        ))}
      </div>
    )
  }

  if (!remaining) return <p className="countdown-ended">La experiencia ha comenzado.</p>

  const units = [
    Math.floor(remaining / 86400000),
    Math.floor((remaining / 3600000) % 24),
    Math.floor((remaining / 60000) % 60),
    Math.floor((remaining / 1000) % 60),
  ]

  return (
    <div className="countdown" aria-label="Cuenta regresiva">
      {units.map((unit, index) => (
        <div key={index}>
          <b>{String(unit).padStart(2, "0")}</b>
          <span>{["Días", "Horas", "Minutos", "Segundos"][index]}</span>
        </div>
      ))}
    </div>
  )
}
