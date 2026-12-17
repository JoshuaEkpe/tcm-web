import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PinIcon, StoreIcon, UserIcon, ChevronDownIcon, SearchIcon } from './Icons'
import './Header.css'

const NAV_LINKS = [
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Verified businesses', to: '/verified-businesses' },
]

export default function Header() {
  const [query, setQuery] = useState('')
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
          <Link to="/vendor/apply">Own a business? Get listed for free</Link>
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
              type="search"
              placeholder="What are you looking for in Abuja?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>

          <nav className="account" aria-label="Account">
            <Link to="/vendor" className="account__vendor">
              <StoreIcon size={17} />
              <span>Vendor dashboard</span>
            </Link>
            <Link to="/sign-in" className="account__signin">
              <UserIcon size={16} />
              <span>Sign in</span>
            </Link>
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
            <Link to="/vendor/apply" className="pill pill--orange">
              Free vendor listings
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
