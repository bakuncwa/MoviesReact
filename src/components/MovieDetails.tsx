import { Link, useParams } from "react-router"

export default function MovieDetails() {
  // The movie id from the URL (/movies/:id), read with React Router.
  const { id } = useParams()

  // Next week: fetch the movie with getMovie(id) from ../api and show its details and reviews.

  return (
    <article className="max-w-2xl">
      <Link to="/" className="text-sm font-medium text-accent hover:text-accent-hover">
        ← All movies
      </Link>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight">Movie details</h1>
      <p className="mt-4 rounded-2xl border border-line bg-surface p-6 text-lg">
        Movie ID: <span className="font-semibold text-accent">{id}</span>
      </p>
    </article>
  )
}
