import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { ROLES, SEED_STAFF, SEED_AUDIT, deviceId } from '../data/staff'

// Demo admin session. It keeps the signed-in team member, the team list and the activity log in the browser.
// With the backend: login returns a staff role, every admin request checks it, and the log is written by the server.
const StaffContext = createContext(null)

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* private mode */ }
}
const now = () => new Date().toLocaleString('en-NG', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })

export function StaffProvider({ children }) {
  const [staff, setStaffState] = useState(() => read('tcm-staff-list', SEED_STAFF))
  const [sessionId, setSessionId] = useState(() => read('tcm-staff-session', null))
  const [audit, setAudit] = useState(() => read('tcm-audit', SEED_AUDIT))
  const [approvals, setApprovals] = useState(() => read('tcm-payout-approvals', {}))
  const [ask, setAsk] = useState(null) // { label, run }

  const me = staff.find((s) => s.id === sessionId && s.status === 'Active') || null
  const role = me ? ROLES[me.role] : null

  const mutate = (fn) => setStaffState((prev) => { const next = fn(prev); write('tcm-staff-list', next); return next })
  const log = (text, who = me?.name || 'Unknown') => {
    setAudit((a) => { const next = [[who, text, now()], ...a].slice(0, 80); write('tcm-audit', next); return next })
  }
  const updateStaff = (id, patch) => mutate((list) => list.map((s) => (s.id === id ? { ...s, ...(typeof patch === 'function' ? patch(s) : patch) } : s)))
  const addStaff = (m) => mutate((list) => [...list, m])
  const can = (area) => !!role && role.areas.includes(area)

  // Step 1: email and password. Five wrong passwords lock the account and alert the Founders.
  function checkPassword(email, pw) {
    const m = staff.find((s) => s.email.toLowerCase() === email.trim().toLowerCase())
    if (!m) return { error: 'This email has not been invited. Admin access is by invitation only.' }
    if (m.status === 'Locked') return { error: 'This account is locked. A Founder must unlock it.' }
    if (m.status === 'Revoked') return { error: 'This access has been switched off. Talk to a Founder.' }
    if (m.status === 'Pending') return { error: 'Your access is not switched on yet. The five gates must finish first.' }
    if (m.password !== pw) {
      const fails = (m.fails || 0) + 1
      if (fails >= 5) { updateStaff(m.id, { fails, status: 'Locked' }); log(`Alert: ${m.name}'s account locked after 5 wrong passwords`, 'System'); return { error: 'Too many wrong passwords. This account is locked and the Founders have been alerted.' } }
      updateStaff(m.id, { fails })
      return { error: 'Wrong email or password.' }
    }
    updateStaff(m.id, { fails: 0 })
    return { member: m }
  }

  // Step 2 passed. A new device is not let in until a Founder approves it.
  function finishSignIn(m) {
    const d = deviceId()
    if (m.devices === null || m.devices.includes(d)) {
      if (m.devices === null) updateStaff(m.id, { devices: [d] })
      setSessionId(m.id); write('tcm-staff-session', m.id)
      log('Signed in from a registered device (Lagos). Founders alerted', m.name)
      return 'ok'
    }
    if (!(m.deviceRequests || []).some((r) => r.id === d)) {
      updateStaff(m.id, { deviceRequests: [...(m.deviceRequests || []), { id: d, at: now() }] })
      log(`Alert: ${m.name} tried to sign in from a new device (${d})`, 'System')
    }
    return 'new-device'
  }
  const signOut = () => { setSessionId(null); write('tcm-staff-session', null) }

  const approvePayout = (id, who) => {
    setApprovals((a) => { const next = { ...a, [id]: [...new Set([...(a[id] || []), who])] }; write('tcm-payout-approvals', next); return next })
  }
  // Sensitive actions ask for the second factor again.
  const confirmAction = (label, run) => setAsk({ label, run })

  // Sign out after 15 minutes without activity.
  const timer = useRef(null)
  useEffect(() => {
    if (!me) return undefined
    const reset = () => { clearTimeout(timer.current); timer.current = setTimeout(() => { signOut(); window.location.assign('/admin/login?idle=1') }, 15 * 60 * 1000) }
    const events = ['mousemove', 'keydown', 'click', 'scroll']
    events.forEach((e) => window.addEventListener(e, reset))
    reset()
    return () => { events.forEach((e) => window.removeEventListener(e, reset)); clearTimeout(timer.current) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [me?.id])

  const value = { staff, me, role, can, checkPassword, finishSignIn, signOut, audit, log, updateStaff, addStaff, approvals, approvePayout, confirmAction }
  return (
    <StaffContext.Provider value={value}>
      {children}
      {ask && <SecondFactor ask={ask} onClose={() => setAsk(null)} onOk={() => { log(ask.label); ask.run(); setAsk(null) }} />}
    </StaffContext.Provider>
  )
}

// The 6-digit code from the authenticator app. Demo: any 6 digits are accepted.
export function CodeField({ value, onChange }) {
  return <input className="alogin__code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="000000" value={value} onChange={(e) => onChange(e.target.value.replace(/\D/g, '').slice(0, 6))} aria-label="6-digit code" />
}

function SecondFactor({ ask, onClose, onOk }) {
  const [code, setCode] = useState('')
  return (
    <div className="pm" role="dialog" aria-modal="true" aria-label="Confirm it is you">
      <div className="pm__scrim" onClick={onClose} />
      <form className="pm__box" onSubmit={(e) => { e.preventDefault(); if (code.length === 6) onOk() }}>
        <div className="pm__head">
          <div><small>Sensitive action</small><b>Confirm it's you</b><span>{ask.label}</span></div>
          <button type="button" aria-label="Close" onClick={onClose}>×</button>
        </div>
        <div className="pm__body">
          <p style={{ margin: 0, fontSize: 14 }}>Enter the 6-digit code from your authenticator app again, even though you are signed in.</p>
          <CodeField value={code} onChange={setCode} />
          <button type="submit" className="btn btn--dark" disabled={code.length !== 6}>Confirm</button>
          <button type="button" className="pm__link" onClick={onClose}>Cancel</button>
          <small className="pm__fine">Demo only. Any 6 digits work.</small>
        </div>
      </form>
    </div>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useStaff = () => useContext(StaffContext)

// Wrap the admin pages. Anyone not signed in as a team member goes to the admin sign-in.
export function RequireStaff({ children }) {
  const { me } = useStaff()
  if (!me) return <Navigate to="/admin/login" replace />
  return children
}
