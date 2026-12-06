import { Link, useParams } from "react-router"

export default function MovieDetails() {
  // Movie id from /movies/:id
  const { id } = useParams()

  // TODO: fetch with getMovie(id)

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
