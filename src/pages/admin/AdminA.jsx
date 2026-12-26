import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useStaff } from '../../auth/StaffContext'
import { ROLES, AREAS } from '../../data/staff'
import NotFound from '../NotFound'
import { Head, Stat, Tag, Bars } from '../../components/Dash'
import { D } from '../../components/DashIcons'
import { A_APPROVALS, STATUS_TONE } from '../../data/dash'
import { usePageTitle } from '../../hooks/usePageTitle'

export function AdminLogin() {
  usePageTitle('Admin sign in')
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { staff, signIn } = useStaff()
  const [email, setEmail] = useState('josh@thecontourmarketing.com')
  const [pw, setPw] = useState('password123')
  const [step, setStep] = useState(1)
  const [who, setWho] = useState(null)
  const [error, setError] = useState('')
  const [tries, setTries] = useState(0)
  const locked = tries >= 5

  function first(e) {
    e.preventDefault()
    if (locked) return
    const m = staff.find((s) => s.email.toLowerCase() === email.trim().toLowerCase())
    if (!m) { setError('This email has not been invited. Admin access is by invitation only.'); return }
    if (m.status !== 'Active') { setError(m.status === 'Revoked' ? 'This access has been switched off. Talk to the Founder.' : 'Your access is not switched on yet. The Founder must finish your checks first.'); return }
    if (pw !== 'password123') { setTries(tries + 1); setError(tries + 1 >= 5 ? 'Too many wrong passwords. This account is locked and the Founder has been alerted.' : 'Wrong email or password.'); return }
    setError(''); setWho(m); setStep(2)
  }
  function second() { signIn(who.id); navigate(ROLES[who.role].home) }

  return (
    <div className="alogin">
      <section className="alogin__art">
        <img src="/logo-white.png" alt="The Contour Marketing" />
        <div><span className="dash-admin-tag" style={{ margin: 0 }}>Admin portal</span><h1>Keep the marketplace trusted.</h1><p>Review businesses, moderate listings and reviews, and grow Abuja's verified directory.</p></div>
        <small>Invited team members only. Every action in this portal is logged.</small>
      </section>
      <section className="alogin__form">
        {step === 1 ? (
          <form onSubmit={first} className="dform">
            <p className="eyebrow">Team sign-in</p>
            <h2 style={{ fontSize: 34 }}>Welcome back</h2>
            {params.get('idle') && <p className="dnote" role="status">You were signed out after 15 minutes without activity.</p>}
            <label className="dfield">Work email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
            <label className="dfield">Password<input type="password" value={pw} onChange={(e) => setPw(e.target.value)} /></label>
            {error && <p className="dnote dnote--bad" role="alert">{error}</p>}
            <button type="submit" className="btn btn--dark" style={{ width: '100%' }} disabled={locked}>Continue →</button>
            <p className="dnote dnote--center">Next you confirm with your passkey. There is no admin sign-up. Access comes only by invitation from the Founder.</p>
            <div className="alogin__demo">
              <small>Demo only: sign in as</small>
              <div className="dchips">{staff.map((m) => <button key={m.id} type="button" className={email === m.email ? 'is-on' : ''} onClick={() => { setEmail(m.email); setError('') }}>{m.name.split(' ')[0]} · {ROLES[m.role].label}</button>)}</div>
            </div>
          </form>
        ) : (
          <div className="dform">
            <p className="eyebrow">Step 2 of 2</p>
            <h2 style={{ fontSize: 34 }}>Confirm it's you</h2>
            <p className="dnote">Hello {who.name.split(' ')[0]}. Use your passkey or security key. We don't use SMS codes for the team, because they can be stolen by SIM swap.</p>
            <button type="button" className="btn btn--dark" style={{ width: '100%' }} onClick={second}>Use my passkey</button>
            <button type="button" className="rejectlink" onClick={() => { setStep(1); setWho(null) }}>Back</button>
            <p className="dnote dnote--center">Demo only. The real check opens your device's passkey prompt.</p>
          </div>
        )}
      </section>
    </div>
  )
}

export function AdminOverview() {
  usePageTitle('Platform overview')
  const { me, role } = useStaff()
  const cats = [['Electronics & Gadgets', 3], ['Beauty & Salons', 3], ['Events & Entertainment', 2], ['Fashion & Clothing', 2], ['Food & Restaurants', 2], ['Other categories', 2]]
  return (
    <>
      <Head eyebrow="Wednesday, 9 December" title="Platform overview" />
      <div className="dpanel mb dyouaccess">
        <div><small>Signed in as</small><b>{me.name}</b><span className="dpill">{role.label}</span></div>
        <div><small>You can act on</small><p>{role.areas.map((a) => AREAS[a].split(':')[0]).join(' · ')}</p></div>
        <div><small>View only</small><p>{Object.keys(AREAS).filter((a) => !role.areas.includes(a) && a !== 'team').map((a) => AREAS[a].split(':')[0]).join(' · ') || 'Nothing. You have full access.'}</p></div>
      </div>
      <div className="dgrid dgrid--4 mb">
        <Stat variant="blue" label="Live businesses" value="14" note="14 of 20 launch goal" />
        <Stat label="Active listings" value="86" note="▲ 21 this month" tone="up" />
        <Stat label="Bookings this week" value="61" note="▲ 30% week on week" tone="up" />
        <Stat label="Buyer accounts" value="1,140" note="▲ 212 this month" tone="up" />
      </div>
      <div className="dgrid dgrid--main mb" style={{ gridTemplateColumns: 'minmax(0,1fr) 380px' }}>
        <div className="dpanel">
          <div className="dpanel__top"><h2>Weekly bookings across the marketplace</h2><small>Last 8 weeks</small></div>
          <Bars data={[12, 15, 19, 24, 30, 38, 47, 61]} showValues height={230} />
        </div>
        <div className="dpanel">
          <h2 className="mb">Businesses by category</h2>
          {cats.map(([c, n]) => <div key={c} className="catbar"><span>{c}</span><span className="meter"><i style={{ width: `${(n / 3) * 100}%` }} /></span><b>{n}</b></div>)}
        </div>
      </div>
      <div className="dgrid dgrid--2">
        <div className="dpanel dpanel--dark">
          <h2 className="mb">Needs attention</h2>
          <dl className="kv" style={{ color: '#fff' }}>
            {[['Businesses awaiting approval', 4, '/admin/approvals'], ['Listings in review', 2, '/admin/listings'], ['Reported reviews', 1, '/admin/reviews'], ['Vendors not replying (48h+)', 2, '/admin/businesses']].map(([t, n, to]) => (
              <div key={t}><dt><Link to={to} style={{ color: '#fff' }}>{t}</Link></dt><dd style={{ color: 'var(--tcm-orange)' }}>{n}</dd></div>
            ))}
          </dl>
        </div>
        <div className="dpanel">
          <h2 className="mb">Recent activity</h2>
          <ul className="activity">
            {[['orange', 'Luma Events & Home submitted an application', 'Today, 9:41 AM'], ['blue', 'Orbit Gadgets received a booking (₦329,000)', 'Today, 7:02 AM'], ['red', 'Review on Pulse Pro Headphones was reported', 'Yesterday'], ['green', 'Aurelia House was approved and went live', 'Thu, 3 Dec']].map(([c, t, w]) => (
              <li key={t}><i className={`dot dot--${c}`} /><span><b>{t}</b><small>{w}</small></span></li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

const Check = ({ ok, label }) => <span className={`chk${ok ? ' is-ok' : ''}`}>{ok ? '✓' : '○'} {label}</span>

export function AdminApprovals() {
  usePageTitle('Approval queue')
  const { confirmAction } = useStaff()
  const [q, setQ] = useState('')
  const [rows, setRows] = useState(A_APPROVALS)
  const list = rows.filter((r) => r.name.toLowerCase().includes(q.toLowerCase()))
  const approve = (id) => setRows(rows.map((r) => (r.id === id ? { ...r, status: 'Approved' } : r)))
  const reject = (id) => setRows(rows.filter((r) => r.id !== id))
  const waiting = rows.filter((r) => r.status !== 'Approved').length
  return (
    <>
      <Head eyebrow="Verification" title="Approval queue" sub="Review new businesses before they go live with a Verified badge.">
        <label className="dsearch"><D name="search" size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search applications" /></label>
      </Head>
      <div className="dgrid dgrid--4 mb">
        <Stat variant="dark" label="Awaiting review" value={waiting} />
        <Stat label="Approved this week" value="6" />
        <Stat label="Live businesses" value="14" />
        <Stat label="Avg. time to approve" value="1.6 days" />
      </div>
      <div className="dpanel" style={{ padding: 8 }}>
        <div className="dscroll"><table className="dtable">
          <thead><tr><th>Business</th><th>Category</th><th>Submitted</th><th>Checks</th><th>Status</th><th className="num">Actions</th></tr></thead>
          <tbody>
            {list.map((r) => (
              <tr key={r.id}>
                <td><div className="dthumb"><img src={`/photos/${r.photo}.jpg`} alt="" /><span>{r.name}<small>{r.area}</small></span></div></td>
                <td>{r.cat}</td><td>{r.when}</td>
                <td><div className="chks"><Check ok={r.phone} label="Phone" /><Check ok={r.photos} label="Photos" /><Check ok={r.visit} label="Visit" /></div></td>
                <td><Tag tone={STATUS_TONE[r.status] || (r.status === 'Pending' ? 'amber' : 'blue')}>{r.status}</Tag></td>
                <td className="num"><div className="acts">
                  <Link to={`/admin/approvals/${r.id}`} className="dbtn dbtn--sm">Review</Link>
                  {r.status !== 'Approved' && <><button type="button" className="dbtn dbtn--sm dbtn--blue" onClick={() => confirmAction(`Approved ${r.name} and published it with the Verified badge`, () => approve(r.id))}>Approve</button><button type="button" className="iconbtn" aria-label="Reject" onClick={() => reject(r.id)}><D name="x" size={12} /></button></>}
                </div></td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </div>
    </>
  )
}

export function AdminReview() {
  const { id } = useParams()
  const a = A_APPROVALS.find((x) => x.id === id)
  const navigate = useNavigate()
  const [checks, setChecks] = useState([true, true, true, false, false])
  const [note, setNote] = useState('Spoke to Hadiza. Studio is above the Jabi Lake Mall car park. Visit Thursday morning.')
  const [done, setDone] = useState('')
  const { confirmAction } = useStaff()
  usePageTitle(a ? `Review ${a.name}` : 'Review')
  if (!a) return <NotFound />
  const labels = ['Phone number confirmed', 'Photos are real and owned', 'Category is correct', 'Address checked on map', 'Location visited']
  return (
    <>
      <Head back={{ to: '/admin/approvals', label: 'Approval queue' }} title={a.name} sub={`Application ${a.id} · submitted ${a.when.toLowerCase()}`} />
      <p style={{ margin: '-12px 0 20px' }}><Tag tone={done ? 'green' : 'amber'}>{done || 'Pending review'}</Tag></p>
      <div className="dgrid dgrid--main" style={{ gridTemplateColumns: 'minmax(0,1fr) 380px' }}>
        <div className="dcol">
          <div className="dpanel">
            <h2 className="mb">Submitted details</h2>
            <dl className="kv2">
              {[['Owner', 'Hadiza L.'], ['Category', a.cat], ['Offers', 'Services'], ['Area', 'Jabi'], ['Address', 'Plot 14, Obafemi Awolowo Way'], ['Phone / WhatsApp', '0803 000 1142'], ['Instagram', '@lumaevents.abj'], ['Hours', 'Mon–Fri 9–7 · Sat 10–6']].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <p className="dsub" style={{ marginTop: 16 }}>Description</p>
            <p style={{ margin: '4px 0 0' }}>A detail-driven Abuja team creating warm event experiences and polished spaces through styling.</p>
          </div>
          <div className="dpanel"><h2 className="mb">Photos (3)</h2><div className="dgrid dgrid--3"><img className="aphoto" src="/photos/eventhall.jpg" alt="" /><img className="aphoto" src="/photos/dining.jpg" alt="" /><img className="aphoto" src="/photos/chair.jpg" alt="" /></div></div>
          <div className="dpanel"><h2 className="mb">Activity</h2><ul className="activity"><li><i className="dot dot--blue" /><span><b>Phone confirmed</b> by Josh A. · 10:20 AM</span></li><li><i className="dot" /><span><b>Application submitted</b> by Hadiza L. · 9:41 AM</span></li></ul></div>
        </div>
        <div className="dcol">
          <div className="dpanel dform">
            <h2>Verification checklist</h2>
            {labels.map((l, i) => <label key={l} className="check-row"><input type="checkbox" checked={checks[i]} onChange={() => setChecks(checks.map((c, j) => (j === i ? !c : c)))} /> {l}</label>)}
            <label className="dfield">Internal note<textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} /></label>
          </div>
          <div className="dpanel dpanel--dark dform">
            <h2>Decision</h2>
            {done ? <p>{done}. The owner has been notified on WhatsApp.</p> : (
              <>
                <button type="button" className="btn btn--orange" onClick={() => confirmAction(`Approved ${a.name} and published it with the Verified badge`, () => setDone('Approved & published'))}>Approve &amp; publish with badge</button>
                <button type="button" className="btn btn--outline-light" onClick={() => setDone('Changes requested')}>Request changes</button>
                <label className="dfield" style={{ color: '#fff' }}>Reject reason<select style={{ background: '#1b1b1b', color: '#fff', borderColor: '#333' }}><option>Could not confirm phone number</option><option>Photos not original</option><option>Outside Abuja</option></select></label>
                <button type="button" className="rejectlink" onClick={() => { setDone('Rejected'); setTimeout(() => navigate('/admin/approvals'), 900) }}>Reject application</button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
