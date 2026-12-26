import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { ROLES, SEED_STAFF, SEED_AUDIT } from '../data/staff'

// Demo admin session. It remembers which team member is signed in, the team list and the activity log in the browser.
// With the backend: admin login returns a staff role, every admin request checks it, and the log is written by the server.
const StaffContext = createContext(null)

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* private mode */ }
}

const now = () => new Date().toLocaleString('en-NG', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })

export function StaffProvider({ children }) {
  const [staff, setStaff] = useState(() => read('tcm-staff-list', SEED_STAFF))
  const [sessionId, setSessionId] = useState(() => read('tcm-staff-session', null))
  const [audit, setAudit] = useState(() => read('tcm-audit', SEED_AUDIT))
  const [approvals, setApprovals] = useState(() => read('tcm-payout-approvals', {}))
  const [ask, setAsk] = useState(null) // { label, run }

  const me = staff.find((s) => s.id === sessionId && s.status === 'Active') || null
  const role = me ? ROLES[me.role] : null

  const saveStaff = (next) => { setStaff(next); write('tcm-staff-list', next) }
  const log = (text, who = me?.name || 'Unknown') => {
    setAudit((a) => { const next = [[who, text, now()], ...a].slice(0, 60); write('tcm-audit', next); return next })
  }
  const signIn = (id) => { setSessionId(id); write('tcm-staff-session', id); const m = staff.find((s) => s.id === id); log('Signed in from a registered device (Lagos)', m?.name) }
  const signOut = () => { setSessionId(null); write('tcm-staff-session', null) }
  const can = (area) => !!role && role.areas.includes(area)
  const updateStaff = (id, patch) => saveStaff(staff.map((s) => (s.id === id ? { ...s, ...patch } : s)))
  const addStaff = (m) => saveStaff([...staff, m])
  const approvePayout = (id, who) => {
    setApprovals((a) => { const next = { ...a, [id]: [...new Set([...(a[id] || []), who])] }; write('tcm-payout-approvals', next); return next })
  }
  // Sensitive actions ask for the second factor again (security plan, layer 4).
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

  const value = { staff, me, role, can, signIn, signOut, audit, log, updateStaff, addStaff, approvals, approvePayout, confirmAction }
  return (
    <StaffContext.Provider value={value}>
      {children}
      {ask && <SecondFactor ask={ask} onClose={() => setAsk(null)} onOk={() => { log(ask.label); ask.run(); setAsk(null) }} />}
    </StaffContext.Provider>
  )
}

function SecondFactor({ ask, onClose, onOk }) {
  return (
    <div className="pm" role="dialog" aria-modal="true" aria-label="Confirm it is you">
      <div className="pm__scrim" onClick={onClose} />
      <div className="pm__box">
        <div className="pm__head">
          <div><small>Sensitive action</small><b>Confirm it's you</b><span>{ask.label}</span></div>
          <button type="button" aria-label="Close" onClick={onClose}>×</button>
        </div>
        <div className="pm__body">
          <p style={{ margin: 0, fontSize: 14 }}>This action asks for your second factor again, even though you are signed in.</p>
          <button type="button" className="btn btn--dark" onClick={onOk}>Use my passkey</button>
          <button type="button" className="pm__link" onClick={onClose}>Cancel</button>
          <small className="pm__fine">Demo only. The real check uses a passkey or security key.</small>
        </div>
      </div>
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
