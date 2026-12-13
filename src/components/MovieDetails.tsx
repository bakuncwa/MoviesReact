import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import DOMPurify from "dompurify"
import type { Movie, Review } from "../types"
import { getMovie } from "../api"
import { formatRuntime, releaseYear } from "../format"

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "long" })

// Movie page: details + published reviews
export default function MovieDetails() {
  const { id } = useParams()
  // Result keyed by id, so a new id shows the loading state
  const [result, setResult] = useState<{ id: string; movie?: Movie; error?: string } | null>(null)
  const current = result?.id === id ? result : null
  const movie = current?.movie ?? null
  const error = current?.error ?? null

  // Fetch on id change; abort on unmount
  useEffect(() => {
    if (!id) return
    const controller = new AbortController()
    getMovie(id, controller.signal)
      .then((movie) => setResult({ id, movie }))
      .catch((err: Error) => {
        if (err.name !== "AbortError")
          setResult({ id, error: err.message.startsWith("404") ? "Movie not found" : err.message })
      })
    return () => controller.abort()
  }, [id])

  const back = (
    <Link to="/" className="text-sm font-medium text-accent hover:text-accent-hover">
      ← All movies
    </Link>
  )

  if (error)
    return (
      <div>
        {back}
        <h1 className="mt-4 text-xl font-semibold">Couldn't load this movie</h1>
        <p className="mt-1 text-muted">{error}</p>
      </div>
    )

  if (!movie)
    return (
      <div>
        {back}
        <div className="mt-6 grid gap-8 md:grid-cols-[18rem_1fr]">
          <div className="aspect-[2/3] animate-pulse rounded-2xl bg-surface-2" />
          <div className="space-y-4">
            <div className="h-10 w-2/3 animate-pulse rounded bg-surface-2" />
            <div className="h-5 w-1/2 animate-pulse rounded bg-surface-2" />
            <div className="h-24 animate-pulse rounded bg-surface-2" />
          </div>
        </div>
      </div>
    )

  const runtime = formatRuntime(movie.runtimeMinutes)
  const reviews = movie.reviews ?? []

  return (
    <article>
      {back}

      <div className="mt-6 grid gap-8 md:grid-cols-[18rem_1fr]">
        <Poster movie={movie} />

        <div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{movie.title}</h1>

          <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-muted">
            <span className="rounded border border-current px-1.5 text-xs font-semibold" title={movie.audienceRating.description ?? undefined}>
              {movie.audienceRating.name}
            </span>
            <span>{releaseYear(movie.releaseDate)}</span>
            {runtime && <span>· {runtime}</span>}
            <span>· {movie.genre.name}</span>
          </p>

          <p className="mt-4 text-lg">
            {movie.averageRating != null ? (
              <>
                <span className="text-star">★</span> <span className="font-semibold">{movie.averageRating.toFixed(1)}</span>
                <span className="text-muted"> / 5 · {movie.reviewCount} {movie.reviewCount === 1 ? "review" : "reviews"}</span>
              </>
            ) : (
              <span className="text-muted">No reviews yet</span>
            )}
          </p>

          {movie.synopsis && <p className="mt-6 max-w-prose text-lg leading-relaxed">{movie.synopsis}</p>}

          <dl className="mt-6 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-2">
            <dt className="text-muted">Movie ID</dt>
            <dd>{id}</dd>
            <dt className="text-muted">Released</dt>
            <dd>{dateFormat.format(new Date(movie.releaseDate))}</dd>
            {movie.director && (
              <>
                <dt className="text-muted">Director</dt>
                <dd>{movie.director.name}</dd>
              </>
            )}
            {movie.studio && (
              <>
                <dt className="text-muted">Studio</dt>
                <dd>{movie.studio.name}</dd>
              </>
            )}
          </dl>

          {movie.trailerUrl && (
            <a
              href={movie.trailerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-full bg-accent px-5 py-2.5 font-medium text-on-accent hover:bg-accent-hover"
            >
              ▶ Watch trailer
            </a>
          )}
        </div>
      </div>

      <section className="mt-12 border-t border-line pt-8">
        <h2 className="text-2xl font-bold tracking-tight">Critic reviews</h2>
        {reviews.length === 0 ? (
          <p className="mt-3 text-muted">No published reviews yet.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line">
            {reviews.map((review) => (
              <ReviewItem key={review.id} review={review} />
            ))}
          </ul>
        )}
      </section>
    </article>
  )
}

function Poster({ movie }: { movie: Movie }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="relative aspect-[2/3] w-full max-w-72 overflow-hidden rounded-2xl bg-surface-2">
      {movie.posterImageUrl && !failed ? (
        <img
          src={movie.posterImageUrl}
          alt={`${movie.title} poster`}
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <div className="flex size-full items-center justify-center p-4 text-center text-lg font-semibold text-muted">
          {movie.title}
        </div>
      )}
    </div>
  )
}

function ReviewItem({ review }: { review: Review }) {
  const date = review.publishedAt ?? review.createdAt
  return (
    <li className="py-6">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-semibold">{review.user?.name ?? "Reelbox critic"}</span>
        <Stars rating={review.rating} />
        <span className="text-sm text-muted">{dateFormat.format(new Date(date))}</span>
      </div>
      {/* Sanitized by Studio on save; purified again before render */}
      <div
        className="review-text mt-2 max-w-prose leading-relaxed"
        dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(review.text) }}
      />
    </li>
  )
}

// 0-5, half steps
function Stars({ rating }: { rating: number }) {
  return (
    <span className="text-star" aria-label={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} aria-hidden="true" className={rating >= n ? "" : rating >= n - 0.5 ? "opacity-60" : "opacity-25"}>
          ★
        </span>
      ))}
      <span className="ml-1.5 text-sm font-semibold text-ink">{rating.toFixed(1)}</span>
    </span>
  )
}
