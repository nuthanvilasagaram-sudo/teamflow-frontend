import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import './Sidebar.css'

function useNarrowScreen() {
  const query = '(max-width: 860px)'
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const media = window.matchMedia(query)
    const onChange = () => setMatches(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return matches
}

const NAV_ITEMS = [
  { id: 'dashboard', path: '/', label: 'Dashboard', icon: 'grid' },
  { id: 'projects', path: '/projects', label: 'Projects', icon: 'folder' },
  { id: 'tasks', path: '/tasks', label: 'Tasks', icon: 'check' },
  { id: 'team', path: '/team', label: 'Team', icon: 'people' },
  { id: 'settings', path: '/settings', label: 'Settings', icon: 'gear' },
]

function NavIcon({ name }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (name === 'grid') {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    )
  }

  if (name === 'folder') {
    return (
      <svg {...common}>
        <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2h7.5A2.5 2.5 0 0 1 21 9.5v7A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Z" />
      </svg>
    )
  }

  if (name === 'check') {
    return (
      <svg {...common}>
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="m8 12 2.5 2.5L16 9" />
      </svg>
    )
  }

  if (name === 'people') {
    return (
      <svg {...common}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19c.6-2.8 2.8-4.5 5.5-4.5s4.9 1.7 5.5 4.5" />
        <circle cx="17" cy="9" r="2.2" />
        <path d="M16.2 14.6c1.8.4 3.2 1.6 3.8 3.4" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18" />
    </svg>
  )
}

export default function Sidebar({ isOpen, onNavigate }) {
  const isNarrow = useNarrowScreen()

  return (
    <aside className={`sidebar${isOpen ? ' is-open' : ''}`} inert={isNarrow && !isOpen ? true : undefined}>
      <div className="sidebar__brand">
        <span className="sidebar__mark" aria-hidden="true">
          TF
        </span>
        <div>
          <p className="sidebar__name">TeamFlow</p>
          <p className="sidebar__workspace">Northwind Studio</p>
        </div>
      </div>

      <nav className="sidebar__nav" aria-label="Main">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => `sidebar__link${isActive ? ' is-active' : ''}`}
            onClick={() => onNavigate?.()}
          >
            <NavIcon name={item.icon} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar__footer">
        <p className="sidebar__plan">Pro workspace</p>
        <p className="sidebar__plan-note">14 of 20 seats in use</p>
      </div>
    </aside>
  )
}