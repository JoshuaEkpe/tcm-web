// Demo storage for delivery bookings, kept in the browser.
// In the backend this is a DeliveryJob (pickup, drop-off, vehicle, price, rider, stage, 4-digit code).
const KEY = 'tcm-deliveries'
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } }
const write = (list) => { try { localStorage.setItem(KEY, JSON.stringify(list)) } catch { /* private mode */ } }

export const listDeliveries = () => read()
export const getDelivery = (ref) => read().find((d) => d.ref === ref) || null

export function createDelivery(data) {
  const ref = `TCM-${Math.floor(26000 + Math.random() * 9000)}`
  const code = String(Math.floor(1000 + Math.random() * 9000))
  const job = { ref, code, stage: 0, createdAt: Date.now(), ...data }
  write([job, ...read()])
  return job
}
export function updateDelivery(ref, patch) {
  write(read().map((d) => (d.ref === ref ? { ...d, ...patch } : d)))
  return getDelivery(ref)
}
