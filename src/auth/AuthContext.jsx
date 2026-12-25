import { createContext, useContext, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

// Demo sign-in. It remembers who is signed in (and as what) in the browser.
// When the Django login is ready, signIn/signOut call the API and the role comes from the account.
const KEY = 'tcm-user'
const AuthContext = createContext(null)

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(load)

  function save(next) {
    setUser(next)
    try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* private mode */ }
  }

  // A brand-new vendor (just signed up) has applied: false until the listing form is submitted.
  function signIn(role, { applied = true } = {}) {
    save({ role, applied, offer: 'products', name: role === 'vendor' ? 'Orbit Gadgets' : 'Kene' })
  }

  // extra = { offer: 'products' | 'services' | 'teaching' | 'both', bizName }
  function markApplied(extra = {}) {
    if (user) save({ ...user, ...extra, name: extra.bizName || user.name, applied: true })
  }

  // Demo only: lets the team preview each vendor type. Not part of the real product.
  function setOffer(offer) {
    if (user) save({ ...user, offer, name: undefined })
  }

  function signOut() {
    setUser(null)
    try { localStorage.removeItem(KEY) } catch { /* private mode */ }
  }

  return <AuthContext.Provider value={{ user, signIn, signOut, markApplied, setOffer }}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)

// Wrap a page that needs an account. Signed-out people go to sign in, then come straight back.
// role="vendor" also needs a vendor account; any signed-in person can use customer pages.
export function RequireAuth({ role, applied, children }) {
  const { user } = useAuth()
  const { pathname, search } = useLocation()
  if (!user || (role === 'vendor' && user.role !== 'vendor')) {
    const next = encodeURIComponent(pathname + search)
    return <Navigate to={`/sign-in?role=${role || 'buyer'}&next=${next}`} replace />
  }
  // The vendor dashboard opens only after the business listing form has been submitted
  if (applied && !user.applied) return <Navigate to="/vendor/apply" replace />
  return children
}
