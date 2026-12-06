import { useEffect, useState } from "react"
import type { Movie } from "../types"
import { getMovies, API_BASE_URL } from "../api"
import MovieCard from "./MovieCard"

export default function Home() {
  const [movies, setMovies] = useState<Movie[] | null>(null) // movies from the API
  const [error, setError] = useState<string | null>(null)

  // Fetch the movies once. The AbortController cancels the request if the component
  // unmounts first (StrictMode mounts twice in development).
  useEffect(() => {
    const controller = new AbortController()
    getMovies(controller.signal)
      .then(setMovies)
      .catch((err: Error) => {
        if (err.name !== "AbortError") setError(err.message)
      })
    return () => controller.abort()
  }, [])

  if (error)
    return (
      <div className="rounded-2xl border border-line bg-surface p-6">
        <h1 className="text-xl font-semibold">Couldn't load movies</h1>
        <p className="mt-1 text-muted">
          {error}. Is the API running at <code>{API_BASE_URL}</code>?
        </p>
      </div>
    )

  return (
    <>
      <section className="mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Now showing</h1>
        <p className="mt-2 text-lg text-muted">
          {movies ? `${movies.length} movies, newest first.` : "Loading movies…"}
        </p>
      </section>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4 xl:grid-cols-5">
        {movies
          ? movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
          : Array.from({ length: 10 }, (_, i) => (
              <div key={i} className="aspect-[2/3] animate-pulse rounded-2xl bg-surface-2" />
            ))}
      </div>
    </>
  )
}
