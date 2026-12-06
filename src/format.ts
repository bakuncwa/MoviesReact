// Display helpers shared by the movie components.

export const releaseYear = (isoDate: string) => new Date(isoDate).getFullYear()

// 135 -> "2h 15m"
export function formatRuntime(minutes: number | null): string | null {
  if (!minutes) return null
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return h ? (m ? `${h}h ${m}m` : `${h}h`) : `${m}m`
}
