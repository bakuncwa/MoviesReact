import type { Movie } from "./types"

// MoviesAPI base URL: https://localhost:7017 in development (.env.development),
// the Azure API in production builds (.env.production).
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "https://localhost:7017"

async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, { signal })
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`)
  return response.json() as Promise<T>
}

// GET /api/movies: every movie, without reviews.
export const getMovies = (signal?: AbortSignal) => getJson<Movie[]>("/api/movies", signal)

// GET /api/movies/{id}: one movie with its published reviews.
export const getMovie = (id: string, signal?: AbortSignal) =>
  getJson<Movie>(`/api/movies/${encodeURIComponent(id)}`, signal)
