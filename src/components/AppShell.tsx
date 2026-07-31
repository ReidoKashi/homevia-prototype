import {
  BookOpen,
  CalendarDots,
  FileText,
  House,
  UsersThree,
} from '@phosphor-icons/react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { usePrototypeStore } from '../store/usePrototypeStore'

const nav = [
  { to: '/patients', label: 'Patients', icon: UsersThree },
  { to: '/today', label: 'Today', icon: CalendarDots },
  { to: '/documents', label: 'Documents', icon: FileText },
  { to: '/guide', label: 'Demo Guide', short: 'Guide', icon: BookOpen },
]

export function AppShell() {
  const location = useLocation()
  const saveState = usePrototypeStore((state) => state.saveState)
  const warning = usePrototypeStore((state) => state.warning)
  const isPrint = location.pathname.startsWith('/print/')
  const isDashboard = location.pathname === '/patients'
  if (isPrint) return <Outlet />

  return (
    <div className={`app-shell ${isDashboard ? 'dashboard-route' : ''}`}>
      {isDashboard && (
        <aside className="dashboard-sidebar" aria-label="Dashboard navigation">
          <NavLink
            to="/patients"
            className="sidebar-brand"
            aria-label="HomeVia dashboard"
          >
            <img
              src="./brand/homevia-logo-white.png"
              alt="HomeVia Transitional Healthcare"
            />
          </NavLink>
          <nav>
            {nav.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to}>
                <Icon size={24} /> {label}
              </NavLink>
            ))}
          </nav>
          <div className="sidebar-person">
            <span>AP</span>
            <div>
              <strong>Alex Parker</strong>
              <small>Care Coordinator</small>
            </div>
          </div>
          <p>Prototype · fictional data only</p>
        </aside>
      )}
      <header className="topbar">
        <NavLink
          to="/patients"
          className="brand-link"
          aria-label="HomeVia patient dashboard"
        >
          <img
            src="./brand/homevia-logo-white.png"
            alt="HomeVia Transitional Healthcare"
          />
        </NavLink>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {nav.map(({ to, label }) => (
            <NavLink key={to} to={to}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="coordinator">
          <span>AP</span>
          <div>
            <strong>Alex Parker</strong>
            <small>Care Coordinator</small>
          </div>
        </div>
      </header>
      {warning && (
        <div className="storage-warning" role="status">
          {warning}
        </div>
      )}
      <main className="page">
        <Outlet />
      </main>
      <footer className="prototype-footer">
        <House weight="fill" /> Prototype · fictional data only{' '}
        <span>
          {saveState === 'saved' ? 'Saved in this browser' : 'Storage error'}
        </span>
      </footer>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {nav.map(({ to, label, short, icon: Icon }) => (
          <NavLink key={to} to={to}>
            <Icon size={24} />
            <span>{short || label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
