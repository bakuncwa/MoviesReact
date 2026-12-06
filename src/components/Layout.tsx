import { Link, NavLink, Outlet } from "react-router"
import Logo from "./Logo"

const currentYear = new Date().getFullYear()

// Page shell shared by every route: sticky <header>, <main> (the current page), <footer>.
export default function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-10 border-b border-line bg-glass backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" aria-label="Reelbox home">
            <Logo />
          </Link>
          <nav className="flex gap-1 text-sm font-medium">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rounded-full px-4 py-2 transition-colors ${
                  isActive ? "bg-accent text-on-accent" : "text-muted hover:bg-surface-2 hover:text-ink"
                }`
              }
            >
              Movies
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <footer className="border-t border-line bg-surface-2/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>© {currentYear} Reelbox. Movies and published critic reviews.</span>
          <span>Data from the Reelbox Movies API</span>
        </div>
      </footer>
    </div>
  )
}
