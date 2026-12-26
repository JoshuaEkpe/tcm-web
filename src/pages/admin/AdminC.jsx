import { useState } from 'react'
import { Head, Stat, Tag } from '../../components/Dash'
import { useStaff } from '../../auth/StaffContext'
import { ROLES, AREAS, GATES, PAYOUT_LIMIT } from '../../data/staff'
import { formatPrice } from '../../utils/formatPrice'
import { usePageTitle } from '../../hooks/usePageTitle'

/* ---------- Money (Finance) ---------- */
const PAYOUTS = [
  { id: 'TCM-24817', biz: 'Orbit Gadgets', amt: 329000, ready: true },
  { id: 'TCM-24790', biz: 'Bright Minds Maths', amt: 64000, ready: true },
  { id: 'TCM-26897', biz: 'Swift Dispatch Abuja', amt: 48600, ready: true },
  { id: 'TCM-24831', biz: 'Aurelia House', amt: 780000, ready: true },
  { id: 'TCM-24840', biz: 'Luma Events & Home', amt: 1150000, ready: true },
  { id: 'TCM-24852', biz: 'Pulse Audio', amt: 92000, ready: false },
]
const BY_CAT = [['Electronics & Gadgets', 238000], ['Events & Entertainment', 171000], ['Beauty & Salons', 96000], ['Education & Tutoring', 74000], ['Logistics & Delivery', 63000]]

export function AdminFinance() {
  usePageTitle('Money')
  const { me, approvals, approvePayout, confirmAction } = useStaff()
  const [released, setReleased] = useState({})
  const [refunded, setRefunded] = useState({})
  const needs = (p) => (p.amt >= PAYOUT_LIMIT ? 2 : 1)
  const done = (p) => released[p.id] || (approvals[p.id] || []).length >= needs(p)

  function approve(p) {
    confirmAction(`Approved payout ${p.id} (${formatPrice(p.amt)}) to ${p.biz}`, () => {
      approvePayout(p.id, me.id)
      const n = new Set([...(approvals[p.id] || []), me.id]).size
      if (n >= needs(p)) setReleased((r) => ({ ...r, [p.id]: true }))
    })
  }
  const dueTotal = PAYOUTS.filter((p) => p.ready && !done(p)).reduce((n, p) => n + p.amt, 0)

  return (
    <>
      <Head eyebrow="Finance" title="Money" sub={`Payouts above ${formatPrice(PAYOUT_LIMIT)} need two different admins to approve.`} />
      <div className="dgrid dgrid--4 mb">
        <Stat variant="blue" label="Held until buyers confirm" value="₦4.82M" note="Across 38 open orders" />
        <Stat label="Commission earned (10%)" value="₦642,000" note="▲ 18% this month" tone="up" />
        <Stat label="Payouts ready to release" value={formatPrice(dueTotal)} />
        <Stat label="Subscription revenue" value="₦186,000" note="Premium and featured" />
      </div>
      <div className="dgrid dgrid--main mb" style={{ gridTemplateColumns: 'minmax(0,1fr) 340px' }}>
        <div className="dpanel" style={{ padding: 8 }}>
          <div className="dscroll"><table className="dtable">
            <thead><tr><th>Order</th><th>Business</th><th className="num">Amount</th><th>Status</th><th className="num">Actions</th></tr></thead>
            <tbody>
              {PAYOUTS.map((p) => {
                const got = (approvals[p.id] || []).length
                const mine = (approvals[p.id] || []).includes(me.id)
                return (
                  <tr key={p.id}>
                    <td>{p.id}</td><td>{p.biz}</td><td className="num">{formatPrice(p.amt)}</td>
                    <td>
                      {done(p) ? <Tag tone="green">Released</Tag>
                        : refunded[p.id] ? <Tag tone="red">Refunded</Tag>
                        : !p.ready ? <Tag tone="gray">Held, buyer has not confirmed</Tag>
                        : needs(p) === 2 ? <Tag tone="amber">{got} of 2 approvals</Tag> : <Tag tone="blue">Ready</Tag>}
                    </td>
                    <td className="num"><div className="acts">
                      {p.ready && !done(p) && !refunded[p.id] && (
                        <button type="button" className="dbtn dbtn--sm dbtn--blue" disabled={mine} title={mine ? 'You already approved this. A different admin must approve it too.' : undefined} onClick={() => approve(p)}>{mine ? 'You approved' : needs(p) === 2 && got === 1 ? 'Approve (2nd)' : 'Approve payout'}</button>
                      )}
                      {!done(p) && !refunded[p.id] && <button type="button" className="dbtn dbtn--sm dbtn--red" onClick={() => confirmAction(`Refunded ${p.id} (${formatPrice(p.amt)}) to the buyer`, () => setRefunded((r) => ({ ...r, [p.id]: true })))}>Refund</button>}
                    </div></td>
                  </tr>
                )
              })}
            </tbody>
          </table></div>
        </div>
        <div className="dpanel">
          <h2 className="mb">Commission by category</h2>
          {BY_CAT.map(([c, n]) => <div key={c} className="catbar"><span>{c}</span><span className="meter"><i style={{ width: `${(n / 238000) * 100}%` }} /></span><b>₦{Math.round(n / 1000)}k</b></div>)}
        </div>
      </div>
    </>
  )
}

/* ---------- Premium & featured (Design & content) ---------- */
export function AdminPremium() {
  usePageTitle('Premium & featured')
  const { confirmAction } = useStaff()
  const [slots, setSlots] = useState(['Orbit Gadgets', 'Aurelia House', 'Luma Events & Home', 'Bright Minds Maths', 'Swift Dispatch Abuja', 'Pulse Audio'])
  const [badge, setBadge] = useState('Gold')
  const move = (i, d) => { const n = [...slots]; const j = i + d; if (j < 0 || j >= n.length) return; [n[i], n[j]] = [n[j], n[i]]; setSlots(n) }
  const plans = [['Orbit Gadgets', 'Premium', 'Slot 1', '31 Jan', 12000], ['Aurelia House', 'Premium', 'Slot 2', '15 Feb', 12000], ['Luma Events & Home', 'Featured', 'Slot 3', '8 Jan', 5000]]
  return (
    <>
      <Head eyebrow="Design & content" title="Premium & featured" sub="Decide how premium businesses look and where featured businesses appear. Finance sees the revenue under Money." />
      <div className="dgrid dgrid--main mb" style={{ gridTemplateColumns: 'minmax(0,1fr) 340px' }}>
        <div className="dpanel">
          <h2 className="mb">Homepage featured slots</h2>
          <p className="dnote" style={{ marginTop: 0 }}>The first slot gets the biggest spot on the homepage.</p>
          {slots.map((n, i) => (
            <div key={n} className="catrow">
              <span className="catrow__move"><button type="button" aria-label="Move up" onClick={() => move(i, -1)}>▲</button><button type="button" aria-label="Move down" onClick={() => move(i, 1)}>▼</button></span>
              <i className="is-on">{String(i + 1).padStart(2, '0')}</i>
              <span><b>{n}</b></span>
              <button type="button" className="dbtn dbtn--sm" onClick={() => confirmAction(`Removed ${n} from the featured slots`, () => setSlots(slots.filter((x) => x !== n)))}>Remove</button>
            </div>
          ))}
        </div>
        <div className="dpanel">
          <h2 className="mb">Premium badge style</h2>
          <div className="dchips mb">{['Gold', 'Blue', 'Black'].map((b) => <button key={b} type="button" className={badge === b ? 'is-on' : ''} onClick={() => setBadge(b)}>{b}</button>)}</div>
          <p className={`dbadge dbadge--${badge.toLowerCase()}`}>★ Premium business</p>
          <p className="dnote">This is what customers see next to a premium business.</p>
        </div>
      </div>
      <div className="dpanel" style={{ padding: 8 }}>
        <div className="dscroll"><table className="dtable">
          <thead><tr><th>Business</th><th>Plan</th><th>Placement</th><th>Ends</th><th className="num">Paid</th></tr></thead>
          <tbody>{plans.map(([b, p, s, e, a]) => <tr key={b}><td>{b}</td><td><Tag tone={p === 'Premium' ? 'blue' : 'amber'}>{p}</Tag></td><td>{s}</td><td>{e}</td><td className="num">{formatPrice(a)}</td></tr>)}</tbody>
        </table></div>
      </div>
    </>
  )
}

/* ---------- Team & access (Founder acts, Owner views) ---------- */
export function AdminTeam() {
  usePageTitle('Team & access')
  const { staff, me, updateStaff, addStaff, audit, log, confirmAction } = useStaff()
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('operations')

  const invite = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    const name = email.split('@')[0]
    addStaff({ id: `${name}-${Date.now()}`, name, email: email.trim(), role, status: 'Pending', gates: { invited: true, account: false, face: false, call: false, approved: false } })
    log(`Invited ${email.trim()} as ${ROLES[role].label}. The invitation works once and expires in 48 hours`)
    setEmail('')
  }
  const NEXT = { account: ['Invitee made their account', 'accepted the invitation'], face: ['Face check passed', 'passed the face check (match 98%, live check passed)'], call: ['Verification call done', 'was confirmed on the verification call'], approved: ['Approve and switch on', 'was approved and switched on'] }
  const advance = (m, g) => {
    const text = `${m.name} ${NEXT[g][1]}`
    const run = () => { updateStaff(m.id, { gates: { ...m.gates, [g]: true }, status: g === 'approved' ? 'Active' : m.status }); if (g !== 'approved') log(text) }
    if (g === 'approved') confirmAction(`${m.name} was approved and switched on`, run); else run()
  }
  const nextGate = (m) => GATES.map(([k]) => k).find((k) => !m.gates[k])

  return (
    <>
      <Head eyebrow="Security" title="Team & access" sub="Only the Founder invites, approves and revokes admins. Everyone on the team sees every page, but acts only in their own area." />
      <div className="dpanel mb" style={{ padding: 8 }}>
        <div className="dscroll"><table className="dtable">
          <thead><tr><th>Person</th><th>Role</th><th>Five gates</th><th>Status</th><th className="num">Actions</th></tr></thead>
          <tbody>
            {staff.map((m) => {
              const g = nextGate(m)
              return (
                <tr key={m.id}>
                  <td><b>{m.name}</b><small style={{ display: 'block', color: 'var(--tcm-muted)' }}>{m.email}</small></td>
                  <td>{ROLES[m.role].label}</td>
                  <td><div className="chks">{GATES.map(([k, l]) => <span key={k} className={`chk${m.gates[k] ? ' is-ok' : ''}`}>{m.gates[k] ? '✓' : '○'} {l}</span>)}</div></td>
                  <td><Tag tone={m.status === 'Active' ? 'green' : m.status === 'Pending' ? 'amber' : 'red'}>{m.status}</Tag></td>
                  <td className="num"><div className="acts">
                    {m.status === 'Pending' && g && g !== 'invited' && <button type="button" className="dbtn dbtn--sm dbtn--blue" onClick={() => advance(m, g)}>{NEXT[g][0]}</button>}
                    {m.status === 'Active' && m.id !== me.id && <button type="button" className="dbtn dbtn--sm dbtn--red" onClick={() => confirmAction(`Revoked ${m.name}'s access immediately`, () => updateStaff(m.id, { status: 'Revoked' }))}>Revoke now</button>}
                  </div></td>
                </tr>
              )
            })}
          </tbody>
        </table></div>
      </div>
      <div className="dgrid dgrid--2 mb">
        <form className="dpanel dform" onSubmit={invite}>
          <h3>Invite someone</h3>
          <label className="dfield">Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@thecontourmarketing.com" /></label>
          <label className="dfield">Role<select value={role} onChange={(e) => setRole(e.target.value)}>{Object.entries(ROLES).filter(([k]) => k !== 'founder').map(([k, r]) => <option key={k} value={k}>{r.label}</option>)}</select></label>
          <p className="dnote">The invitation works once and expires in 48 hours. The person has no access until all five gates pass.</p>
          <button type="submit" className="btn btn--orange">Send invitation</button>
        </form>
        <div className="dpanel">
          <h3 className="mb">What each role can act on</h3>
          <div className="dscroll"><table className="dtable">
            <thead><tr><th>Role</th>{Object.keys(AREAS).map((a) => <th key={a}>{AREAS[a].split(':')[0]}</th>)}</tr></thead>
            <tbody>{Object.values(ROLES).map((r) => <tr key={r.label}><td><b>{r.label}</b></td>{Object.keys(AREAS).map((a) => <td key={a}>{r.areas.includes(a) ? '✓' : '·'}</td>)}</tr>)}</tbody>
          </table></div>
        </div>
      </div>
      <div className="dpanel">
        <h3 className="mb">Activity log</h3>
        <ul className="activity">
          {audit.slice(0, 14).map(([who, what, when], i) => <li key={i}><i className="dot dot--blue" /><span><b>{who}: {what}</b><small>{when}</small></span></li>)}
        </ul>
        <p className="dnote">Admins can't edit or delete this log.</p>
      </div>
    </>
  )
}
