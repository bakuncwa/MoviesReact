// These types match the DTOs in MoviesAPI (MoviesAPI/DTOs). Dates arrive as ISO 8601 strings.

export interface Genre {
  id: number
  name: string
}

export interface AudienceRating {
  id: number
  name: string // "PG-13"
  description: string | null // "Parents Strongly Cautioned"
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
  rating: number // 0 to 5 in half steps
  text: string // sanitized rich-text HTML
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
  averageRating: number | null // 0 to 5, null when there are no published reviews
  reviewCount: number
  genre: Genre
  audienceRating: AudienceRating
  director: Director | null
  studio: Studio | null
  reviews?: Review[] // only GET /api/movies/{id} includes these
}
