import { Link, Outlet } from "react-router"

const currentYear = new Date().getFullYear()

// Header, page (Outlet), footer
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

// Logo mark + wordmark
function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 64 64" className="size-9 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="rb-mark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2f6b3a" />
            <stop offset="1" stopColor="#8b5a2b" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="18" fill="url(#rb-mark)" />
        <path
          fill="#fff"
          fillRule="evenodd"
          d="M17 13h30a3.5 3.5 0 0 1 3.5 3.5v31A3.5 3.5 0 0 1 47 51H17a3.5 3.5 0 0 1-3.5-3.5v-31A3.5 3.5 0 0 1 17 13Zm7 4.5v29h16v-29H24Zm-6 1.5v5h3.5v-5H18Zm0 10.5v5h3.5v-5H18Zm0 10.5v5h3.5v-5H18Zm24.5-21v5H46v-5h-3.5Zm0 10.5v5H46v-5h-3.5Zm0 10.5v5H46v-5h-3.5Z"
        />
      </svg>
      <span className="text-2xl font-extrabold tracking-tight">
        Reel<span className="text-accent">box</span>
      </span>
    </span>
  )
}
