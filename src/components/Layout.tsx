import { lazy, Suspense } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import siteLogo from '../assets/logos.png'
import { useWorldCup } from '../hooks/useWorldCup'
import StaleDataBanner from './StaleDataBanner'

const GlobalBackground = lazy(() => import('./three/GlobalBackground'))

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/groups', label: 'Groups' },
  { to: '/teams', label: 'Teams' },
  { to: '/matches', label: 'Matches' },
  { to: '/ai-predictions', label: 'AI Picks' },
  { to: '/predictions', label: 'My Picks' },
  { to: '/players', label: 'Players' },
]

export default function Layout() {
  const { dataSource, cacheAge, refetch, refreshing } = useWorldCup()

  return (
    <div className="relative flex min-h-screen flex-col">
      <Suspense fallback={null}>
        <GlobalBackground />
      </Suspense>
      <header className="sticky top-0 z-50 border-b border-wc-border bg-wc-dark/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-3">
            <img
              src={siteLogo}
              alt="World Cup 2026"
              className="h-11 w-11 rounded-lg object-contain"
            />
            <div>
              <h1 className="text-lg font-bold text-white sm:text-xl">
                World Cup 2026
              </h1>
              <p className="text-xs text-gray-400">USA · Mexico · Canada</p>
            </div>
          </Link>

          <nav className="flex gap-1 overflow-x-auto">
            {navItems.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-wc-green text-white'
                      : 'text-gray-300 hover:bg-wc-card hover:text-white'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        {dataSource === 'cached' && cacheAge != null && (
          <StaleDataBanner
            cacheAge={cacheAge}
            onRetry={refetch}
            refreshing={refreshing}
          />
        )}
        <Outlet />
      </main>

      <footer className="border-t border-wc-border py-6 text-center text-sm text-gray-500">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <p>
            Data from{' '}
            <a
              href="https://worldcup26.ir"
              target="_blank"
              rel="noreferrer"
              className="text-wc-green hover:underline"
            >
              worldcup26.ir
            </a>
          </p>
          <span className="hidden text-gray-600 sm:inline" aria-hidden="true">
            ·
          </span>
          <p className="text-gray-400">
            Vibe Coded by{' '}
            <a
              href="https://github.com/Emmyekwe"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-wc-gold hover:underline"
            >
              Emmyekwe
            </a>
          </p>
          <span className="hidden text-gray-600 sm:inline" aria-hidden="true">
            ·
          </span>
          <Link to="/privacy" className="text-gray-400 hover:text-wc-green">
            Privacy Policy
          </Link>
          <span className="hidden text-gray-600 sm:inline" aria-hidden="true">
            ·
          </span>
          <Link to="/terms" className="text-gray-400 hover:text-wc-green">
            Terms of Use
          </Link>
          <span className="hidden text-gray-600 sm:inline" aria-hidden="true">
            ·
          </span>
          <Link to="/cookies" className="text-gray-400 hover:text-wc-green">
            Cookies Policy
          </Link>
        </div>
      </footer>
    </div>
  )
}
