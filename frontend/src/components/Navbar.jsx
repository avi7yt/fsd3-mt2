import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 5.5C4 4.67 4.67 4 5.5 4H11.17C11.7 4 12.21 4.21 12.59 4.59L19.41 11.41C20.2 12.2 20.2 13.47 19.41 14.25L14.25 19.41C13.47 20.2 12.2 20.2 11.41 19.41L4.59 12.59C4.21 12.21 4 11.7 4 11.17V5.5Z"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <circle cx="8.5" cy="8.5" r="1.4" fill="currentColor" />
            </svg>
          </span>
          <span className="brand-text">
            <span className="brand-title">Campus Lost &amp; Found</span>
            <span className="brand-sub">Student Help Desk Portal</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/items"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Browse Items
          </NavLink>
          <Link to="/report" className="btn btn-primary btn-sm nav-cta">
            + Report Item
          </Link>
        </nav>

        <button
          type="button"
          className="nav-menu-btn"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      <div className={`mobile-nav${menuOpen ? ' open' : ''}`}>
        <div className="mobile-nav-links">
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/items"
            onClick={closeMenu}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Browse Items
          </NavLink>
          <Link
            to="/report"
            onClick={closeMenu}
            className="btn btn-primary nav-cta-mobile"
          >
            + Report Item
          </Link>
        </div>
      </div>
    </header>
  )
}
