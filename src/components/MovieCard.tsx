import { useState } from "react"
import { Link } from "react-router"
import type { Movie } from "../types"
import { formatRuntime, releaseYear } from "../format"

// One movie in the Home grid. The whole card links to /movies/{id}.
export default function MovieCard({ movie }: { movie: Movie }) {
  const runtime = formatRuntime(movie.runtimeMinutes)
  const [posterFailed, setPosterFailed] = useState(false) // dead poster URL -> title placeholder

  return (
    <Link
      to={`/movies/${movie.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-accent"
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-surface-2">
        {movie.posterImageUrl && !posterFailed ? (
          <img
            src={movie.posterImageUrl}
            alt={`${movie.title} poster`}
            loading="lazy"
            onError={() => setPosterFailed(true)}
            className="absolute inset-0 size-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center p-4 text-center text-lg font-semibold text-muted">
            {movie.title}
          </div>
        )}
        <span className="absolute top-2 left-2 rounded-md bg-black/70 px-2 py-0.5 text-xs font-semibold text-white">
          {movie.audienceRating.name}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <h2 className="line-clamp-2 text-base font-semibold leading-snug group-hover:text-accent">
          {movie.title}
        </h2>
        <p className="text-sm text-muted">
          {releaseYear(movie.releaseDate)}
          {runtime && <> · {runtime}</>} · {movie.genre.name}
        </p>
        <p className="mt-auto pt-2 text-sm">
          {movie.averageRating != null ? (
            <>
              <span className="text-star">★</span>{" "}
              <span className="font-semibold">{movie.averageRating.toFixed(1)}</span>
              <span className="text-muted"> ({movie.reviewCount})</span>
            </>
          ) : (
            <span className="text-muted">No reviews yet</span>
          )}
        </p>
      </div>
    </Link>
  )
}
