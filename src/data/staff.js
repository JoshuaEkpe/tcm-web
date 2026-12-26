// Admin team, roles and what each role may act on.
// Everyone on the team can SEE every admin page. A role can only ACT in the areas listed for it.
// This is the demo. With the backend, every admin request checks the staff role (phase 6).

export const AREAS = {
  ops: 'Operations: approvals, businesses, listings, buyer requests, reviews',
  money: 'Money: payouts, refunds, payments and disputes',
  content: 'Design & content: categories, premium and featured placements',
  team: 'Team & access: invitations, approvals and revoking admins',
}

export const ROLES = {
  founder: { label: 'Founder (full access)', areas: ['ops', 'money', 'content', 'team'], home: '/admin' },
  owner: { label: 'Owner (MD)', areas: ['ops', 'money', 'content'], home: '/admin' },
  finance: { label: 'Finance', areas: ['money'], home: '/admin/finance' },
  content: { label: 'Design & content', areas: ['content'], home: '/admin/categories' },
  operations: { label: 'Operations', areas: ['ops'], home: '/admin/approvals' },
}

// Which area a page belongs to. Overview has none, so it has no actions to block.
export function areaOf(pathname) {
  const p = pathname.replace(/\/$/, '')
  if (/^\/admin\/(approvals|businesses|listings|requests|reviews)/.test(p)) return 'ops'
  if (/^\/admin\/(finance|disputes)/.test(p)) return 'money'
  if (/^\/admin\/(categories|premium)/.test(p)) return 'content'
  if (/^\/admin\/team/.test(p)) return 'team'
  return null
}

// The five gates from the security plan, in order.
export const GATES = [
  ['invited', 'Invited'],
  ['account', 'Account made'],
  ['face', 'Face check'],
  ['call', 'Verification call'],
  ['approved', 'Founder approved'],
]
const ALL = { invited: true, account: true, face: true, call: true, approved: true }

export const SEED_STAFF = [
  { id: 'joshua', name: 'Joshua Ekpe', email: 'josh@thecontourmarketing.com', role: 'founder', status: 'Active', gates: ALL },
  { id: 'ebimo', name: 'Ebimo', email: 'ebimo@thecontourmarketing.com', role: 'founder', status: 'Active', gates: ALL },
  { id: 'esther', name: 'Esther', email: 'esther@thecontourmarketing.com', role: 'finance', status: 'Active', gates: ALL },
  { id: 'daniel', name: 'Daniel', email: 'daniel@thecontourmarketing.com', role: 'content', status: 'Active', gates: ALL },
]

export const SEED_AUDIT = [
  ['Joshua Ekpe', 'Approved Aurelia House and published it with the Verified badge', '3 Dec, 3:12 PM'],
  ['Esther', 'Released payout TCM-24790 (₦64,000) to Bright Minds Maths', '2 Dec, 11:40 AM'],
  ['Daniel', 'Reordered homepage categories', '1 Dec, 4:05 PM'],
  ['Joshua Ekpe', 'Approved Daniel, Esther and Ebimo after face check and verification call', '24 Nov, 10:00 AM'],
]

// Payouts above this need two different admins to approve.
export const PAYOUT_LIMIT = 500000
