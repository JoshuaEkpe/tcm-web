// Demo storage for lesson bookings, kept in the browser.
// In the backend this becomes a Booking record (student, plan, schedule, payment status)
// plus a message thread between the customer and the teacher.
const KEY = 'tcm-lessons'

function read() {
  try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] }
}
function write(list) {
  try { localStorage.setItem(KEY, JSON.stringify(list)) } catch { /* private mode */ }
}

export const listLessons = () => read()
export const getLesson = (ref) => read().find((l) => l.ref === ref) || null

export function createLesson(data) {
  const ref = `TCM-${Math.floor(25000 + Math.random() * 9000)}`
  const lesson = {
    ref, status: 'awaiting', createdAt: Date.now(), messages: [], ...data,
  }
  write([lesson, ...read()])
  return lesson
}

export function updateLesson(ref, patch) {
  const next = read().map((l) => (l.ref === ref ? { ...l, ...(typeof patch === 'function' ? patch(l) : patch) } : l))
  write(next)
  return next.find((l) => l.ref === ref)
}
