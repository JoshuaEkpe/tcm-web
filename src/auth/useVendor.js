import { useAuth } from './AuthContext'
import { typeOf } from '../data/vendorTypes'

// One place that answers "what kind of vendor is signed in?".
// The menu, wording and sample data all come from here.
export function useVendor() {
  const { user } = useAuth()
  const t = typeOf(user?.offer)
  const biz = { ...t.biz, name: user?.name || t.biz.name }
  return { ...t, biz }
}
