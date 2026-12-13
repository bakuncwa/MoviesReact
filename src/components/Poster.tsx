import { useState } from "react"
import type { Movie } from "../types"

// Poster; title if missing or broken
export default function Poster({ movie, className = "" }: { movie: Movie; className?: string }) {
  const [failed, setFailed] = useState(false)

  return movie.posterImageUrl && !failed ? (
    <img
      src={movie.posterImageUrl}
      alt={`${movie.title} poster`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`absolute inset-0 size-full object-cover ${className}`}
    />
  ) : (
    <div className="flex size-full items-center justify-center p-4 text-center text-lg font-semibold text-muted">
      {movie.title}
    </div>
  )
}
