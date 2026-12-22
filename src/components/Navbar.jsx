import { useEffect, useRef, useState } from 'react'
import './Navbar.css'

const NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Maya Chen commented on Website Redesign',
    time: '12 min ago',
  },
  {
    id: 'n2',
    title: 'Sprint review moved to Thursday, 2:00 PM',
    time: '1 hour ago',
  },
  {
    id: 'n3',
    title: '3 tasks are due before the end of today',
    time: '3 hours ago',
  },
]

export default function Navbar({ searchQuery, onSearchChange, onMenuClick }) {
  const [noticesOpen, setNoticesOpen] = useState(false)
  const noticeRef = useRef(null)

  useEffect(() => {
    function handlePointerDown(event) {
      if (!noticeRef.current?.contains(event.target)) {
        setNoticesOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [])

  return (
    <header className="navbar">
      <button
        type="button"
        className="navbar__menu"
        aria-label="Open menu"
        onClick={onMenuClick}
      >
        <span />
        <span />
        <span />
      </button>

      <form className="navbar__search" role="search" onSubmit={(event) => event.preventDefault()}>
        <label className="visually-hidden" htmlFor="workspace-search">
          Search projects and tasks
        </label>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>
        <input
          id="workspace-search"
          type="search"
          placeholder="Search projects and tasks"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </form>

      <div className="navbar__actions">
        <div className="navbar__notices" ref={noticeRef}>
          <button
            type="button"
            className="navbar__icon-button"
            aria-label={`Notifications, ${NOTIFICATIONS.length} unread`}
            aria-expanded={noticesOpen}
            onClick={() => setNoticesOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 16V10a6 6 0 1 1 12 0v6l1.5 2H4.5L6 16Z" />
              <path d="M10 19a2 2 0 0 0 4 0" />
            </svg>
            <span className="navbar__badge">{NOTIFICATIONS.length}</span>
          </button>

          {noticesOpen && (
            <div className="navbar__panel" role="region" aria-label="Notifications">
              <p className="navbar__panel-title">Notifications</p>
              <ul>
                {NOTIFICATIONS.map((notice) => (
                  <li key={notice.id}>
                    <p>{notice.title}</p>
                    <span>{notice.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="navbar__profile">
          <span className="navbar__avatar" aria-hidden="true">
            AQ
          </span>
          <span className="navbar__identity">
            <span className="navbar__user">Avery Quinn</span>
            <span className="navbar__role">Workspace owner</span>
          </span>
        </div>
      </div>
    </header>
  )
}
