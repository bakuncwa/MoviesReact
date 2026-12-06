import { Link, Outlet } from "react-router"
import Logo from "./Logo"

const currentYear = new Date().getFullYear()

// Shared shell: header, main (Outlet), footer
export default function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-10 border-b border-line bg-glass backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" aria-label="Reelbox home">
            <Logo />
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <footer className="border-t border-line bg-surface-2/60">
        <div className="mx-auto max-w-7xl px-4 py-6 text-sm text-muted sm:px-6 lg:px-8">
          © {currentYear} Reelbox
        </div>
      </footer>
    </div>
  )
}
