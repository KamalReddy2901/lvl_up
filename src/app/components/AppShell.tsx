import { NavLink, Outlet } from 'react-router-dom'
import { BrainCircuit, BookOpenCheck, Compass, LibraryBig } from 'lucide-react'

const navItems = [
  { to: '/', label: 'Home', icon: Compass },
  { to: '/analyzer', label: 'Analyzer', icon: BrainCircuit },
  { to: '/library', label: 'Role Library', icon: LibraryBig },
  { to: '/learning-path', label: 'Learning Path', icon: BookOpenCheck },
]

export function AppShell() {
  return (
    <div className="app-frame">
      <header className="topbar">
        <div className="brand-block">
          <div className="brand-mark" aria-hidden="true">
            L
          </div>
          <div>
            <p className="brand-title">Lvl-up</p>
            <p className="brand-subtitle">AI Skill Gap Analyzer</p>
          </div>
        </div>
        <nav className="top-nav" aria-label="Primary">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>
      </header>

      <main className="page-shell">
        <Outlet />
      </main>

      <footer className="footer">
        <p>Built for hackathons. Structured for real career growth.</p>
      </footer>
    </div>
  )
}
