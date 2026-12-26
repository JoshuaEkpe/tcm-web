import { useEffect, useState } from 'react'
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { D } from './DashIcons'
import { useAuth } from '../auth/AuthContext'
import { useVendor } from '../auth/useVendor'
import { useStaff } from '../auth/StaffContext'
import { AREAS, ROLES, areaOf } from '../data/staff'
import './Dash.css'

/* ---------- sidebars ---------- */
const ADMIN_NAV = [
  { to: '/admin', end: true, label: 'Overview', icon: 'grid' },
  { to: '/admin/approvals', label: 'Approvals', icon: 'shieldCheck', badge: 4, area: 'ops' },
  { to: '/admin/businesses', label: 'Businesses', icon: 'store', area: 'ops' },
  { to: '/admin/listings', label: 'Listings', icon: 'box', badge: 2, area: 'ops' },
  { to: '/admin/requests', label: 'Buyer requests', icon: 'pulse', badge: 3, area: 'ops' },
  { to: '/admin/finance', label: 'Money', icon: 'bars', area: 'money' },
  { to: '/admin/disputes', label: 'Payments & disputes', icon: 'card', badge: 1, area: 'money' },
  { to: '/admin/reviews', label: 'Reported reviews', icon: 'chat', badge: 1, area: 'ops' },
  { to: '/admin/categories', label: 'Categories', icon: 'list', area: 'content' },
  { to: '/admin/premium', label: 'Premium & featured', icon: 'star', area: 'content' },
  { to: '/admin/team', label: 'Team & access', icon: 'lock', area: 'team', ownersOnly: true },
]

function Logo() {
  return <img className="dash-logo" src="/logo-white.png" alt="The Contour Marketing" />
}

function Sidebar({ kind, onNavigate }) {
  const { signOut } = useAuth()
  const v = useVendor()
  const vendor = kind === 'vendor'
  const staff = useStaff()
  const navigate = useNavigate()
  const myRole = staff?.me?.role
  const nav = vendor ? v.nav : ADMIN_NAV.filter((n) => !n.ownersOnly || myRole === 'founder' || myRole === 'owner')
  return (
    <aside className={`dash-side dash-side--${kind}`}>
      <Link to={vendor ? '/vendor' : '/admin'} className="dash-side__logo" onClick={onNavigate}><Logo /></Link>
      {vendor ? (
        <div className="dash-biz">
          <img src={`/photos/${v.biz.photo}.jpg`} alt="" />
          <span><b>{v.biz.name}</b><small><i /> Verified · Free plan</small></span>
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
            {!vendor && n.area && !staff?.can(n.area) && <em className="is-view">view</em>}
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
            <Link to={`/business/${v.biz.slug}`} onClick={onNavigate}><D name="out" size={14} /> View storefront</Link>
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
            <span>{(staff?.me?.name || 'A')[0]}</span>
            <p><b>{staff?.me?.name || 'Admin'}</b><small>{ROLES[myRole]?.label || 'Admin'}</small></p>
            <button type="button" className="dash-me__out" onClick={() => { staff?.signOut(); onNavigate?.(); navigate('/admin/login') }}>Log out</button>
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
  const v = useVendor()
  const staff = useStaff()
  const area = kind === 'admin' ? areaOf(pathname) : null
  const canAct = kind !== 'admin' || area === null || !!staff?.can(area)

  useEffect(() => {
    document.body.classList.add('is-dash')
    return () => document.body.classList.remove('is-dash')
  }, [])
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  // View-only pages: everyone on the team can look, but only the role that owns the area can act.
  // This greys the action buttons. The real block is on the server, which checks the role on every request.
  useEffect(() => {
    if (canAct) return undefined
    const root = document.querySelector('.dash-content')
    if (!root) return undefined
    const SEL = 'button.dbtn, button.btn, button.rejectlink, button.iconbtn, .dchips button, .catrow__move button, form button[type=submit], form input, form select, form textarea'
    const lock = () => root.querySelectorAll(SEL).forEach((el) => {
      if (el.dataset.ro) return
      el.dataset.ro = '1'; el.dataset.was = el.disabled ? '1' : ''; el.disabled = true
      el.title = `Your role (${ROLES[staff.me.role].label}) can't do this`
    })
    lock()
    const mo = new MutationObserver(lock)
    mo.observe(root, { childList: true, subtree: true })
    return () => { mo.disconnect(); root.querySelectorAll('[data-ro]').forEach((el) => { el.disabled = !!el.dataset.was; delete el.dataset.ro; delete el.dataset.was; el.removeAttribute('title') }) }
  }, [canAct, pathname, staff?.me?.role]) // eslint-disable-line react-hooks/exhaustive-deps

  if (kind === 'admin' && !staff?.me) return <Navigate to="/admin/login" replace />

  return (
    <div className={`dash dash--${kind}`}>
      <div className={`dash-drawer${open ? ' is-open' : ''}`}>
        <Sidebar kind={kind} onNavigate={() => setOpen(false)} />
      </div>
      {open && <button className="dash-scrim" aria-label="Close menu" onClick={() => setOpen(false)} />}
      <div className="dash-main">
        <div className="dash-mobilebar">
          <button type="button" onClick={() => setOpen(true)} aria-label="Open menu"><D name="menu" size={20} /></button>
          <b>{kind === 'vendor' ? v.biz.name : 'Admin portal'}</b>
        </div>
        <div className="dash-content">
          {!canAct && (
            <p className="dash-viewonly" role="status">
              <D name="eye" size={16} />
              <span><b>View only.</b> Your role ({ROLES[staff.me.role].label}) can look at this page but not change anything here. {AREAS[area].split(':')[0]} is handled by {Object.values(ROLES).filter((r) => r.areas.includes(area)).map((r) => r.label).join(', ')}.</span>
            </p>
          )}
          <Outlet />
        </div>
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
