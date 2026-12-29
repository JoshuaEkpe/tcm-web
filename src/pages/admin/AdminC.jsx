import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Head, Stat, Tag } from '../../components/Dash'
import { useStaff, CodeField } from '../../auth/StaffContext'
import { ROLES, AREAS, GATES, PAYOUT_LIMIT, deviceId } from '../../data/staff'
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

/* ---------- Team & access (Founders act, others view) ---------- */
export function AdminTeam() {
  usePageTitle('Team & access')
  const { staff, me, updateStaff, addStaff, audit, log, confirmAction } = useStaff()
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('operations')

  const invite = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    const id = `inv-${Math.random().toString(36).slice(2, 8)}`
    addStaff({ id, name: email.split('@')[0], email: email.trim(), role, status: 'Pending', password: '', devices: [], deviceRequests: [], fails: 0, gates: { invited: true, account: false, face: false, call: false, approved: false } })
    log(`Invited ${email.trim()} as ${ROLES[role].label}. The invitation works once and expires in 48 hours`)
    setEmail('')
  }
  const call = (m) => { updateStaff(m.id, (x) => ({ gates: { ...x.gates, call: true } })); log(`Verification call with ${m.name} done and confirmed`) }
  const approve = (m) => confirmAction(`Approved ${m.name} and switched their access on`, () => updateStaff(m.id, (x) => ({ status: 'Active', gates: { ...x.gates, approved: true } })))
  const requests = staff.flatMap((m) => (m.deviceRequests || []).map((r) => ({ m, r })))
  const decide = (m, r, ok) => confirmAction(`${ok ? 'Approved' : 'Denied'} a new device for ${m.name} (${r.id})`, () => updateStaff(m.id, (x) => ({ devices: ok ? [...(x.devices || []), r.id] : x.devices, deviceRequests: x.deviceRequests.filter((q) => q.id !== r.id) })))

  return (
    <>
      <Head eyebrow="Security" title="Team & access" sub="Only the Founders invite, approve and revoke admins. Everyone on the team sees every page, but acts only in their own area." />
      <div className="dpanel mb" style={{ padding: 8 }}>
        <div className="dscroll"><table className="dtable">
          <thead><tr><th>Person</th><th>Role</th><th>Five gates</th><th>Status</th><th className="num">Actions</th></tr></thead>
          <tbody>
            {staff.map((m) => {
              const waiting = m.status === 'Pending' && (!m.gates.account || !m.gates.face)
              return (
                <tr key={m.id}>
                  <td><b>{m.name}</b><small style={{ display: 'block', color: 'var(--tcm-muted)' }}>{m.email}</small></td>
                  <td>{ROLES[m.role].label}</td>
                  <td>
                    <div className="chks">{GATES.map(([k, l]) => <span key={k} className={`chk${m.gates[k] ? ' is-ok' : ''}`}>{m.gates[k] ? '✓' : '○'} {l}</span>)}</div>
                    {m.faceResult && <small style={{ display: 'block', marginTop: 6, color: 'var(--tcm-muted)' }}>Face check: {m.faceResult}</small>}
                    {waiting && <small style={{ display: 'block', marginTop: 6 }}>Waiting for them to finish. Their one-time link: <Link to={`/admin/invite/${m.id}`}>/admin/invite/{m.id}</Link></small>}
                  </td>
                  <td><Tag tone={m.status === 'Active' ? 'green' : m.status === 'Pending' ? 'amber' : 'red'}>{m.status}</Tag></td>
                  <td className="num"><div className="acts">
                    {m.status === 'Pending' && m.gates.account && m.gates.face && !m.gates.call && <button type="button" className="dbtn dbtn--sm dbtn--blue" onClick={() => call(m)}>Verification call done</button>}
                    {m.status === 'Pending' && m.gates.call && !m.gates.approved && <button type="button" className="dbtn dbtn--sm dbtn--blue" onClick={() => approve(m)}>Approve and switch on</button>}
                    {m.status === 'Locked' && <button type="button" className="dbtn dbtn--sm dbtn--blue" onClick={() => confirmAction(`Unlocked ${m.name}'s account`, () => updateStaff(m.id, { status: 'Active', fails: 0 }))}>Unlock</button>}
                    {(m.status === 'Active' || m.status === 'Locked') && m.id !== me.id && <button type="button" className="dbtn dbtn--sm dbtn--red" onClick={() => confirmAction(`Revoked ${m.name}'s access immediately`, () => updateStaff(m.id, { status: 'Revoked' }))}>Revoke now</button>}
                  </div></td>
                </tr>
              )
            })}
          </tbody>
        </table></div>
      </div>
      {requests.length > 0 && (
        <div className="dpanel mb">
          <h3 className="mb">New device requests</h3>
          {requests.map(({ m, r }) => (
            <div key={m.id + r.id} className="drow" style={{ justifyContent: 'space-between', padding: '10px 0', borderTop: '1px solid var(--tcm-border)' }}>
              <span><b>{m.name}</b> wants to sign in from device <b>{r.id}</b><small style={{ display: 'block', color: 'var(--tcm-muted)' }}>Requested {r.at}</small></span>
              <span className="acts"><button type="button" className="dbtn dbtn--sm dbtn--blue" onClick={() => decide(m, r, true)}>Approve</button><button type="button" className="dbtn dbtn--sm dbtn--red" onClick={() => decide(m, r, false)}>Deny</button></span>
            </div>
          ))}
        </div>
      )}
      <div className="dgrid dgrid--2 mb">
        <form className="dpanel dform" onSubmit={invite}>
          <h3>Gate 1: invite someone</h3>
          <label className="dfield">Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@thecontourmarketing.com" /></label>
          <label className="dfield">Role<select value={role} onChange={(e) => setRole(e.target.value)}>{Object.entries(ROLES).filter(([k]) => k !== 'founder').map(([k, r]) => <option key={k} value={k}>{r.label}</option>)}</select></label>
          <p className="dnote">The link works once and expires in 48 hours. The person then makes their account (gate 2) and scans their face (gate 3). You make the verification call (gate 4) and approve (gate 5). Until then they have no access.</p>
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
          {audit.slice(0, 16).map(([who, what, when], i) => <li key={i}><i className={`dot dot--${who === 'System' ? 'red' : 'blue'}`} /><span><b>{who}: {what}</b><small>{when}</small></span></li>)}
        </ul>
        <p className="dnote">Admins can't edit or delete this log.</p>
      </div>
    </>
  )
}

/* ---------- Invitation page: gates 2 and 3, done by the invited person ---------- */
function Shell({ children }) {
  return (
    <div className="alogin">
      <section className="alogin__art">
        <img src="/logo-white.png" alt="The Contour Marketing" />
        <div><span className="dash-admin-tag" style={{ margin: 0 }}>Admin invitation</span><h1>Welcome to the team.</h1><p>Your access is switched on only after five gates. You have passed the first one by opening this link.</p></div>
        <small>This link works once and expires 48 hours after it was sent.</small>
      </section>
      <section className="alogin__form"><div className="dform">{children}</div></section>
    </div>
  )
}

export function AdminInvite() {
  usePageTitle('Admin invitation')
  const { id } = useParams()
  const { staff, updateStaff, log } = useStaff()
  const m = staff.find((x) => x.id === id)
  const [f, setF] = useState({ name: '', pw: '', pw2: '', code: '', safe: false })
  const [consent, setConsent] = useState(false)
  const [phase, setPhase] = useState('idle') // face check: idle, running, done
  const [prompt, setPrompt] = useState('')
  const [error, setError] = useState('')

  if (!m || m.status === 'Revoked') return <Shell><p className="eyebrow">Invitation</p><h2 style={{ fontSize: 30 }}>This invitation is not valid</h2><p className="dnote">It may have expired or already been used. Ask a Founder to send a new one.</p></Shell>
  if (m.status === 'Active') return <Shell><p className="eyebrow">All done</p><h2 style={{ fontSize: 30 }}>You are approved</h2><p className="dnote">All five gates have passed.</p><Link to="/admin/login" className="btn btn--dark" style={{ width: '100%' }}>Go to sign-in</Link></Shell>

  const makeAccount = (e) => {
    e.preventDefault()
    if (f.pw.length < 12) { setError('Use at least 12 characters for the password.'); return }
    if (f.pw !== f.pw2) { setError('The two passwords do not match.'); return }
    if (f.code.length !== 6) { setError('Enter the 6-digit code from your authenticator app.'); return }
    if (!f.safe) { setError('Confirm that this device is safe to use for admin work.'); return }
    updateStaff(m.id, (x) => ({ name: f.name.trim() || x.name, password: f.pw, devices: [deviceId()], gates: { ...x.gates, account: true } }))
    log('Made their account and registered this device', f.name.trim() || m.name)
    setError('')
  }
  const faceCheck = () => {
    setPhase('running')
    const steps = ['Look straight at the camera', 'Blink twice', 'Turn your head slowly to the left', 'Matching your face to your registered photo']
    steps.forEach((t, i) => setTimeout(() => setPrompt(t), i * 1100))
    setTimeout(() => {
      updateStaff(m.id, (x) => ({ faceResult: 'match 98%, live check passed', gates: { ...x.gates, face: true } }))
      log('Face check passed (match 98%, live check passed). Waiting for the verification call', m.name)
      setPhase('done')
    }, steps.length * 1100)
  }

  if (!m.gates.account) {
    return (
      <Shell>
        <p className="eyebrow">Gate 2 of 5 · {ROLES[m.role].label}</p>
        <h2 style={{ fontSize: 30 }}>Make your account</h2>
        <form onSubmit={makeAccount} className="dform">
          <label className="dfield">Your full name<input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required /></label>
          <label className="dfield">Email<input value={m.email} readOnly /></label>
          <label className="dfield">Password (12 or more characters)<input type="password" value={f.pw} onChange={(e) => setF({ ...f, pw: e.target.value })} autoComplete="new-password" required /></label>
          <label className="dfield">Repeat password<input type="password" value={f.pw2} onChange={(e) => setF({ ...f, pw2: e.target.value })} autoComplete="new-password" required /></label>
          <div className="dfield">Set up your authenticator app<small>Scan this code with an authenticator app, then type the 6-digit code it shows.</small><div className="alogin__qr" aria-hidden="true">QR</div><CodeField value={f.code} onChange={(v) => setF({ ...f, code: v })} /></div>
          <label className="check-row"><input type="checkbox" checked={f.safe} onChange={(e) => setF({ ...f, safe: e.target.checked })} /> This device has a screen lock and current updates, and is not shared or public.</label>
          {error && <p className="dnote dnote--bad" role="alert">{error}</p>}
          <button type="submit" className="btn btn--dark" style={{ width: '100%' }}>Continue to face check</button>
        </form>
      </Shell>
    )
  }
  if (!m.gates.face) {
    return (
      <Shell>
        <p className="eyebrow">Gate 3 of 5</p>
        <h2 style={{ fontSize: 30 }}>Face check</h2>
        <p className="dnote">You scan your face live on camera. It is checked against the photo registered for you, and a live test (blinking, turning your head) makes sure a photo or video can't be used.</p>
        <div className="alogin__cam" aria-live="polite">{phase === 'running' ? prompt : 'Camera preview (demo)'}</div>
        <label className="check-row"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> I agree that my face scan is stored encrypted, only the Founders can open it, and it is never used for anything else.</label>
        <button type="button" className="btn btn--dark" style={{ width: '100%' }} disabled={!consent || phase === 'running'} onClick={faceCheck}>{phase === 'running' ? 'Checking…' : 'Start face check'}</button>
      </Shell>
    )
  }
  return (
    <Shell>
      <p className="eyebrow">Gates 4 and 5 of 5</p>
      <h2 style={{ fontSize: 30 }}>Almost there</h2>
      <p className="dnote">Your account and face check are done. A Founder will call you on a number they already know to confirm it was you, then switch your access on.</p>
      <div className="chks" style={{ display: 'grid', gap: 8 }}>{GATES.map(([k, l]) => <span key={k} className={`chk${m.gates[k] ? ' is-ok' : ''}`}>{m.gates[k] ? '✓' : '○'} {l}</span>)}</div>
      <p className="dnote">You can close this page. Try signing in again once you hear from the Founder.</p>
    </Shell>
  )
}
