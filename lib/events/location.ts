const hiddenLocationPrefix = /^ubicaci[oó]n secreta\s*[·-]\s*/i

export function getPublicLocationLabel(location: string | null | undefined) {
  const visibleLocation = location?.replace(hiddenLocationPrefix, "").trim()
  return visibleLocation || "Tepoztlán, Morelos"
}
