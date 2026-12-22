import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PinIcon, StoreIcon, UserIcon, ChevronDownIcon, SearchIcon, MenuIcon, XIcon, HeartIcon } from './Icons'
import { useAuth } from '../auth/AuthContext'
import './Header.css'

const MENU = [
  { label: 'Browse all', to: '/search' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Verified businesses', to: '/verified-businesses' },
  { label: 'My bookings', to: '/account' },
  { label: 'Saved', to: '/saved' },
  { label: 'Sign in', to: '/sign-in' },
  { label: 'Vendor dashboard', to: '/vendor' },
]

const NAV_LINKS = [
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Verified businesses', to: '/verified-businesses' },
]

export default function Header() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const { user, signOut } = useAuth()
  const isBuyer = user?.role === 'buyer' // buyers don't need the vendor links
  const home = user?.role === 'vendor' ? '/vendor' : '/account'
  const navigate = useNavigate()

  function handleSearch(event) {
    event.preventDefault()
    const q = query.trim()
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search')
  }

  return (
    <header className="site-header">
      {/* Thin black strip (hidden on phones) */}
      <div className="topbar">
        <div className="topbar__inner">
          <span className="topbar__place">
            <PinIcon size={14} />
            Discover trusted businesses across Abuja
          </span>
          {!isBuyer && <Link to="/vendor/apply">Own a business? Get listed for free</Link>}
        </div>
      </div>

      {/* Logo, search and account links */}
      <div className="mainbar">
        <div className="mainbar__inner">
          <Link to="/" className="brand" aria-label="The Contour Marketing home">
            <img src="/logo-white.png" alt="The Contour Marketing" />
          </Link>

          <form className="searchbar" role="search" onSubmit={handleSearch}>
            <SearchIcon size={18} />
            <label htmlFor="header-search" className="sr-only">
              Search
            </label>
            <input
              id="header-search"
              name="q"
              autoComplete="off"
              type="search"
              placeholder="What are you looking for in Abuja?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>

          <nav className="account" aria-label="Account">
            {isBuyer ? (
              <Link to="/saved" className="account__vendor">
                <HeartIcon size={17} />
                <span>Saved</span>
              </Link>
            ) : (
              <Link to="/vendor" className="account__vendor">
                <StoreIcon size={17} />
                <span>Vendor dashboard</span>
              </Link>
            )}
            <Link to={user ? home : '/sign-in'} className="account__signin">
              <UserIcon size={16} />
              <span>{user ? 'My account' : 'Sign in'}</span>
            </Link>
            {user && (
              <Link to="/" className="account__vendor account__out" onClick={signOut}>
                <span>Sign out</span>
              </Link>
            )}
            <button type="button" className="account__menu" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
              <MenuIcon size={22} />
            </button>
          </nav>
        </div>
      </div>

      {/* Main navigation (hidden on phones, the bottom tab bar takes over) */}
      <div className="navbar">
        <div className="navbar__inner">
          <nav className="navbar__links" aria-label="Main">
            <Link to="/search" className="navbar__browse">
              Browse all <ChevronDownIcon size={14} />
            </Link>
            {NAV_LINKS.map((link) => (
              <Link key={link.label} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="navbar__actions">
            {!isBuyer && (
              <Link to="/vendor/apply" className="pill pill--orange">
                Free vendor listings
              </Link>
            )}
          </div>
        </div>
      </div>
      {open && (
        <div className="drawer" role="dialog" aria-label="Menu">
          <div className="drawer__scrim" onClick={() => setOpen(false)} />
          <aside className="drawer__panel" onClick={(e) => e.target.closest('a') && setOpen(false)}>
            <div className="drawer__head">
              <strong>Menu</strong>
              <button type="button" aria-label="Close menu" onClick={() => setOpen(false)}><XIcon size={20} /></button>
            </div>
            <nav>
              {MENU.filter((l) => !(user && l.label === 'Sign in') && !(isBuyer && l.label === 'Vendor dashboard')).map((l) => <Link key={l.label} to={l.to}>{l.label}</Link>)}
              {user && <Link to="/" onClick={signOut}>Sign out</Link>}
            </nav>
            {!isBuyer && <Link to="/vendor/apply" className="pill pill--orange">Free vendor listings</Link>}
          </aside>
        </div>
      )}
    </header>
  )
}
