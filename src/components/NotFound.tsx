import { Link } from "react-router"

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-4xl font-extrabold tracking-tight">Page not found</h1>
      <p className="mt-2 text-muted">That reel isn't in the box.</p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-full bg-accent px-5 py-2.5 font-medium text-on-accent hover:bg-accent-hover"
      >
        Browse movies
      </Link>
    </div>
  )
}
