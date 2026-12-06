// Mirrors MoviesAPI DTOs; dates as ISO strings

export interface Genre {
  id: number
  name: string
}

export interface AudienceRating {
  id: number
  name: string
  description: string | null
}

export interface Director {
  id: number
  name: string
  bio: string | null
}

export interface Studio {
  id: number
  name: string
}

export interface User {
  name: string
}

export interface Review {
  id: number
  movieId: number
  rating: number // 0-5, half steps
  text: string // sanitized HTML
  createdAt: string
  publishedAt: string | null
  user: User | null
}

export interface Movie {
  id: number
  title: string
  synopsis: string | null
  releaseDate: string
  runtimeMinutes: number | null
  posterImageUrl: string | null
  trailerUrl: string | null
  averageRating: number | null // null when no reviews
  reviewCount: number
  genre: Genre
  audienceRating: AudienceRating
  director: Director | null
  studio: Studio | null
  reviews?: Review[] // GET /api/movies/{id} only
}
