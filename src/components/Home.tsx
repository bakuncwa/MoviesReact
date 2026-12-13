import type { Movie } from "../types"
import { API_BASE_URL, useApi } from "../api"
import MovieCard from "./MovieCard"

// /: all movies
export default function Home() {
  const { data: movies, error } = useApi<Movie[]>("/api/movies")

  if (error)
    return (
      <div>
        <h1 className="text-xl font-semibold">Couldn't load movies</h1>
        <p className="mt-1 text-muted">
          {error}. Is the API running at <code>{API_BASE_URL}</code>?
        </p>
      </div>
    )

  return (
    <>
      <h1 className="sr-only">Movies</h1>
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
