import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { D } from './DashIcons'
import { useAuth } from '../auth/AuthContext'
import './Dash.css'

/* ---------- sidebars ---------- */
const VENDOR_NAV = [
  { to: '/vendor', end: true, label: 'Overview', icon: 'grid' },
  { to: '/vendor/leads', label: 'Leads', icon: 'pulse', badge: 4 },
  { to: '/vendor/analytics', label: 'Analytics', icon: 'bars', pro: true },
  { to: '/vendor/listings', label: 'My listings', icon: 'box' },
  { to: '/vendor/listings/new', label: 'Add listing', icon: 'plus' },
  { to: '/vendor/bookings', label: 'Bookings', icon: 'calendar', badge: 3 },
  { to: '/vendor/enquiries', label: 'Enquiries', icon: 'chat', badge: 3 },
  { to: '/vendor/earnings', label: 'Earnings', icon: 'card' },
  { to: '/vendor/reviews', label: 'Reviews', icon: 'star' },
  { to: '/vendor/settings', label: 'Profile & plan', icon: 'shield' },
]

const ADMIN_NAV = [
  { to: '/admin', end: true, label: 'Overview', icon: 'grid' },
  { to: '/admin/approvals', label: 'Approvals', icon: 'shieldCheck', badge: 4 },
  { to: '/admin/businesses', label: 'Businesses', icon: 'store' },
  { to: '/admin/listings', label: 'Listings', icon: 'box', badge: 2 },
  { to: '/admin/requests', label: 'Buyer requests', icon: 'pulse', badge: 3 },
  { to: '/admin/disputes', label: 'Payments & disputes', icon: 'card', badge: 1 },
  { to: '/admin/reviews', label: 'Reported reviews', icon: 'chat', badge: 1 },
  { to: '/admin/categories', label: 'Categories', icon: 'list' },
]

function Logo() {
  return <img className="dash-logo" src="/logo-white.png" alt="The Contour Marketing" />
}

function Sidebar({ kind, onNavigate }) {
  const { signOut } = useAuth()
  const vendor = kind === 'vendor'
  const nav = vendor ? VENDOR_NAV : ADMIN_NAV
  return (
    <aside className={`dash-side dash-side--${kind}`}>
      <Link to={vendor ? '/vendor' : '/admin'} className="dash-side__logo" onClick={onNavigate}><Logo /></Link>
      {vendor ? (
        <div className="dash-biz">
          <img src="/photos/phone.jpg" alt="" />
          <span><b>Orbit Gadgets</b><small><i /> Verified · Free plan</small></span>
        </div>
      ) : (
        <span className="dash-admin-tag">Admin portal</span>
      )}
      <nav>
        {nav.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.end} onClick={onNavigate} className={({ isActive }) => `dash-nav${isActive ? ' is-on' : ''}`}>
            <D name={n.icon} size={16} />
            <span>{n.label}</span>
            {n.badge && <em>{n.badge}</em>}
            {n.pro && <em className="is-pro">PRO</em>}
          </NavLink>
        ))}
      </nav>
      {vendor ? (
        <>
          <div className="dash-promo">
            <b>Go Premium</b>
            <p>Featured placement, priority in search and full analytics.</p>
            <Link to="/vendor/upgrade" className="btn btn--orange" onClick={onNavigate}>Upgrade</Link>
          </div>
          <div className="dash-side__foot">
            <Link to="/business/orbit-gadgets" onClick={onNavigate}><D name="out" size={14} /> View storefront</Link>
            <Link to="/" onClick={() => { signOut(); onNavigate?.() }}><D name="logout" size={14} /> Log out</Link>
          </div>
        </>
      ) : (
        <>
          <div className="dash-goal">
            <b>Launch goal</b>
            <p>20 verified businesses</p>
            <span className="dash-bar"><i style={{ width: '70%' }} /></span>
            <small>14 of 20 live</small>
          </div>
          <div className="dash-me">
            <span>J</span>
            <p><b>Josh A.</b><small>Founder · Admin</small></p>
            <Link to="/admin/login" onClick={onNavigate}>Log out</Link>
          </div>
        </>
      )}
    </aside>
  )
}

/* ---------- layout ---------- */
export function DashLayout({ kind }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    document.body.classList.add('is-dash')
    return () => document.body.classList.remove('is-dash')
  }, [])
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <div className={`dash dash--${kind}`}>
      <div className={`dash-drawer${open ? ' is-open' : ''}`}>
        <Sidebar kind={kind} onNavigate={() => setOpen(false)} />
      </div>
      {open && <button className="dash-scrim" aria-label="Close menu" onClick={() => setOpen(false)} />}
      <div className="dash-main">
        <div className="dash-mobilebar">
          <button type="button" onClick={() => setOpen(true)} aria-label="Open menu"><D name="menu" size={20} /></button>
          <b>{kind === 'vendor' ? 'Orbit Gadgets' : 'Admin portal'}</b>
        </div>
        <div className="dash-content"><Outlet /></div>
      </div>
    </div>
  )
}

/* ---------- small building blocks ---------- */
export function Head({ eyebrow, title, sub, back, children }) {
  return (
    <header className="dash-head">
      <div>
        {back && <Link to={back.to} className="dash-back">← {back.label}</Link>}
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {sub && <p className="dash-sub">{sub}</p>}
      </div>
      {children && <div className="dash-head__actions">{children}</div>}
    </header>
  )
}

export function Stat({ label, value, note, tone, variant }) {
  return (
    <div className={`stat${variant ? ` stat--${variant}` : ''}`}>
      <small>{label}</small>
      <b>{value}</b>
      {note && <span className={tone ? `is-${tone}` : ''}>{note}</span>}
    </div>
  )
}

export function Tag({ tone = 'gray', children }) {
  return <span className={`dtag dtag--${tone}`}>{children}</span>
}

export function Tabs({ items, value, onChange }) {
  return (
    <div className="dtabs" role="tablist">
      {items.map((t) => (
        <button key={t} type="button" role="tab" aria-selected={value === t} className={value === t ? 'is-on' : ''} onClick={() => onChange(t)}>{t}</button>
      ))}
    </div>
  )
}

export function Toggle({ on, onChange, label }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={label} className={`toggle${on ? ' is-on' : ''}`} onClick={() => onChange(!on)}><i /></button>
}

export function Bars({ data, labels, highlightLast = true, height = 150, showValues }) {
  const max = Math.max(...data)
  return (
    <div className="bars" style={{ height }}>
      {data.map((v, i) => (
        <div key={i} className="bars__col">
          {showValues && <small>{v}</small>}
          <i className={highlightLast && i === data.length - 1 ? 'is-last' : ''} style={{ height: `${(v / max) * 100}%` }} />
        </div>
      ))}
      {labels && <div className="bars__labels">{labels.map((l) => <span key={l}>{l}</span>)}</div>}
    </div>
  )
}
