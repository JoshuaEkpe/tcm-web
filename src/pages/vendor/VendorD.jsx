import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Head, Stat, Tag, Tabs, Toggle } from '../../components/Dash'
import { vendorGets, COMMISSION } from '../../data/dash'
import { useVendor } from '../../auth/useVendor'
import { TeacherProfilePanel } from './VendorE'
import { formatPrice } from '../../utils/formatPrice'
import { usePageTitle } from '../../hooks/usePageTitle'
import PayModal from '../../components/PayModal'

const BANKS = ['GTBank', 'Access Bank', 'First Bank', 'UBA', 'Zenith Bank', 'Kuda', 'Opay', 'Moniepoint']

export function VendorEarnings() {
  const v = useVendor()
  const V_PAYMENTS = v.data.payments
  usePageTitle('Earnings')
  const [account, setAccount] = useState({ bank: 'GTBank', last4: '4471' })
  const [step, setStep] = useState('view') // view | form | code | done
  const [form, setForm] = useState({ bank: 'GTBank', number: '' })
  const [code, setCode] = useState('')
  const numOk = /^\d{10}$/.test(form.number)
  const finish = () => { setAccount({ bank: form.bank, last4: form.number.slice(-4) }); setStep('done'); setForm({ ...form, number: '' }); setCode('') }
  const [tab, setTab] = useState('All')
  const [acc, setAcc] = useState({ online: true, pickup: true, wa: true })
  const rows = V_PAYMENTS.filter((p) => tab === 'All' || (tab === 'Held' && p.tone === 'blue') || (tab === 'Paid out' && p.tone === 'green') || (tab === 'Disputes' && p.tone === 'red'))
  return (
    <>
      <Head eyebrow="Online payments" title="Earnings" sub="Payouts go to your bank the next working day after a buyer confirms receipt.">
        <Link to="/vendor/enquiries/1/payment-link" className="btn btn--orange">Send a payment link</Link>
      </Head>
      <div className="dgrid dgrid--4 mb">
        <Stat variant="blue" label="Paid out this month" value={formatPrice(vendorGets(329000) + vendorGets(7500))} note="2 payouts" />
        <Stat label="Held until buyers confirm" value={formatPrice(vendorGets(329000))} note="1 order" />
        <Stat label="Next payout" value={formatPrice(vendorGets(77000))} note="Tomorrow, Thu 10 Dec" tone="warn" />
        <Stat variant="warm" label="Paused by disputes" value={formatPrice(vendorGets(89000))} note="1 open case · respond by Fri" tone="red" />
      </div>
      <div className="dgrid dgrid--main">
        <div className="dpanel">
          <div className="dpanel__top"><h2>Payments</h2><Tabs items={['All', 'Held', 'Paid out', 'Disputes']} value={tab} onChange={setTab} /></div>
          <div className="dscroll">
            <table className="dtable">
              <thead><tr><th>Order</th><th>Buyer</th><th>Paid</th><th>You get</th><th>Status</th></tr></thead>
              <tbody>
                {rows.map((p) => (
                  <tr key={p.ref}><td><b>{p.title}</b><br /><small style={{ color: 'var(--tcm-muted)' }}>{p.ref}</small></td><td>{p.buyer}</td><td><b>{formatPrice(p.paid)}</b></td><td><b>{formatPrice(p.get)}</b></td><td><Tag tone={p.tone}>{p.status}</Tag></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="dnote">“You get” is the amount paid minus the Paystack fee (1.5% + ₦100, capped at ₦2,000).{COMMISSION > 0 ? ` Minus our ${COMMISSION * 100}% commission.` : ' No platform commission during launch.'}</p>
        </div>
        <div className="dcol">
          <div className="dpanel dpanel--dark dform">
            <small style={{ color: 'var(--tcm-orange)', fontWeight: 800, letterSpacing: '.18em' }}>PAYOUT ACCOUNT</small>
            <h2 style={{ fontSize: 24 }}>{account.bank} • • • • {account.last4}</h2>
            <small>{v.biz.name}</small>
            <small style={{ color: '#8fb4ff' }}>● Name matches your verified business</small>

            {step === 'view' && (
              <button type="button" className="btn btn--outline-light" onClick={() => setStep('form')}>Change account</button>
            )}
            {step === 'done' && (
              <>
                <p className="paynote">Account updated. Payouts are paused for 24 hours to protect you from fraud, and resume tomorrow.</p>
                <button type="button" className="btn btn--outline-light" onClick={() => setStep('form')}>Change again</button>
              </>
            )}
            {step === 'form' && (
              <form className="dform paychange" onSubmit={(e) => { e.preventDefault(); if (numOk) setStep('code') }}>
                <label className="dfield">Bank
                  <select value={form.bank} onChange={(e) => setForm({ ...form, bank: e.target.value })}>{BANKS.map((x) => <option key={x}>{x}</option>)}</select>
                </label>
                <label className="dfield">Account number
                  <input inputMode="numeric" maxLength={10} value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value.replace(/\D/g, '') })} placeholder="10 digits" />
                </label>
                {numOk && <small style={{ color: '#8fb4ff' }}>● ORBIT GADGETS LTD (name matches)</small>}
                <button type="submit" className="btn btn--orange" disabled={!numOk}>Send code to my phone</button>
                <button type="button" className="paycancel" onClick={() => setStep('view')}>Cancel</button>
              </form>
            )}
            {step === 'code' && (
              <form className="dform paychange" onSubmit={(e) => { e.preventDefault(); if (code.length === 6) finish() }}>
                <label className="dfield">6-digit code sent to 0809 000 4471
                  <input inputMode="numeric" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} placeholder="••••••" />
                </label>
                <button type="submit" className="btn btn--orange" disabled={code.length !== 6}>Confirm new account</button>
                <button type="button" className="paycancel" onClick={() => setStep('form')}>Back</button>
              </form>
            )}
            {step !== 'done' && <small>Changing your account pauses payouts for 24 hours and sends a code to your phone, to protect you from fraud.</small>}
          </div>
          <div className="dpanel">
            <h3 className="mb">Payment settings</h3>
            {[['online', 'Accept online payments'], ['pickup', 'Also allow pay on pickup'], ['wa', 'WhatsApp me for each payment']].map(([k, t]) => (
              <div key={k} className="dsetrow"><span>{t}</span><Toggle on={acc[k]} onChange={(v) => setAcc({ ...acc, [k]: v })} label={t} /></div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export function VendorAnalytics() {
  const v = useVendor()
  usePageTitle('Analytics')
  const [range, setRange] = useState('30 days')
  const views = [48, 62, 55, 70, 66, 84, 78, 92, 110, 100, 122, 140]
  const enq = [28, 36, 30, 38, 42, 48, 46, 54, 52, 60, 58, 72]
  return (
    <>
      <Head eyebrow="Insights · Premium" title="Analytics"><Tabs items={['7 days', '30 days', '90 days']} value={range} onChange={setRange} /></Head>
      <div className="dgrid dgrid--4 mb">
        <Stat label="Views" value="2,480" note="▲ 18%" tone="up" />
        <Stat label="Enquiries" value="37" note="▲ 12%" tone="up" />
        <Stat label="Bookings" value="22" note="▲ 9%" tone="up" />
        <Stat label="Search appearances" value="9,100" note="▲ 24%" tone="up" />
      </div>
      <div className="dpanel mb">
        <div className="dpanel__top"><h2>Views and enquiries</h2><small>● Profile &amp; listing views &nbsp; <span style={{ color: 'var(--tcm-orange)' }}>●</span> Enquiries + bookings (×10)</small></div>
        <div className="twobars">
          {views.map((v, i) => (
            <div key={i}><i style={{ height: `${(v / 140) * 100}%` }} /><i className="is-o" style={{ height: `${(enq[i] / 140) * 100}%` }} /></div>
          ))}
        </div>
      </div>
      <div className="dgrid dgrid--2 mb">
        <div className="dpanel">
          <h3 className="mb">Where buyers find you</h3>
          {[['Search on The Contour Marketing', 46], ['Category pages', 24], ['Your shared profile link', 19], ['Deals & homepage', 11]].map(([t, v]) => (
            <div key={t} className="src"><p><span>{t}</span><b>{v}%</b></p><span className="meter"><i style={{ width: `${v * 2}%` }} /></span></div>
          ))}
        </div>
        <div className="dpanel">
          <h3 className="mb">Top searches that showed you</h3>
          <ol className="tops">{v.searches.map(([t, n], i) => <li key={t}><span>{i + 1}</span>{t}<b>{n}</b></li>)}</ol>
        </div>
      </div>
      <div className="dpanel">
        <h3 className="mb">Listing performance</h3>
        <div className="dscroll"><table className="dtable">
          <thead><tr><th>Listing</th><th>Views</th><th>Enquiries</th><th>{v.words.bookings}</th><th>Conversion</th></tr></thead>
          <tbody>{v.topListings.map((r) => <tr key={r[0]}><td><b>{r[0]}</b></td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td style={{ color: 'var(--tcm-blue)', fontWeight: 800 }}>{r[4]}</td></tr>)}</tbody>
        </table></div>
      </div>
    </>
  )
}

export function VendorReviews() {
  const v = useVendor()
  usePageTitle('Reviews')
  const [items, setItems] = useState(v.data.reviews)
  const [draft, setDraft] = useState({})
  const [flagged, setFlagged] = useState([])
  const post = (id) => { if ((draft[id] || '').trim()) { setItems(items.map((r) => (r.id === id ? { ...r, reply: draft[id] } : r))); setDraft({ ...draft, [id]: '' }) } }
  return (
    <>
      <Head eyebrow="Reputation" title="Reviews" />
      <div className="dgrid dgrid--main" style={{ gridTemplateColumns: '300px minmax(0,1fr)' }}>
        <div className="dpanel dpanel--dark">
          <b style={{ fontSize: 56, letterSpacing: '-.04em' }}>4.8</b>
          <p style={{ color: 'var(--tcm-orange)', margin: '4px 0' }}>★★★★★</p>
          <small>24 verified reviews</small>
          <div style={{ marginTop: 18 }}>
            {[[5, 20], [4, 3], [3, 1], [2, 0], [1, 0]].map(([s, n]) => (
              <p key={s} className="rbar"><span>{s}</span><span className="meter"><i style={{ width: `${(n / 20) * 100}%`, background: 'var(--tcm-orange)' }} /></span><span>{n}</span></p>
            ))}
          </div>
          <small>Buyers mention <b style={{ color: '#fff' }}>sealed boxes, fast replies</b> and <b style={{ color: '#fff' }}>after-sales support</b> most.</small>
        </div>
        <div className="dcol">
          {items.map((r) => (
            <div key={r.id} className="dpanel rev">
              <div className="rev__top"><i>{r.name[0]}</i><span><b>{r.name}</b><small>{r.item} · {r.when}</small></span><em>{'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}</em></div>
              <p>{r.text}</p>
              {r.reply ? (
                <div className="rev__reply"><small>Your reply</small>{r.reply}</div>
              ) : (
                <div className="rev__form"><small>Reply publicly</small><div><textarea rows={2} aria-label="Reply publicly" placeholder="Thank the buyer or respond to their feedback." value={draft[r.id] || ''} onChange={(e) => setDraft({ ...draft, [r.id]: e.target.value })} /><button type="button" className="dbtn dbtn--dark" onClick={() => post(r.id)}>Post reply</button></div></div>
              )}
              <button type="button" className="rev__report" onClick={() => setFlagged([...flagged, r.id])} disabled={flagged.includes(r.id)}>{flagged.includes(r.id) ? 'Reported. We\'ll take a look' : 'Report this review'}</button>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export function VendorSettings() {
  const v = useVendor()
  usePageTitle('Business profile & plan')
  const [saved, setSaved] = useState(false)
  const [n, setN] = useState({ wa: true, mail: true, weekly: false })
  const [hours, setHours] = useState({ week: '9:00 AM – 8:00 PM', sun: '1:00 PM – 6:00 PM' })
  const [editHours, setEditHours] = useState(false)
  return (
    <>
      <Head eyebrow="Settings" title="Business profile & plan">
        <Link to={`/business/${v.biz.slug}`} className="dbtn">Preview storefront</Link>
        <button type="button" className="btn btn--orange" onClick={() => setSaved(true)}>{saved ? 'Saved ✓' : 'Save changes'}</button>
      </Head>
      <div className="dgrid dgrid--main" style={{ gridTemplateColumns: 'minmax(0,1fr) 360px' }}>
        <div className="dcol">
          <div className="dpanel" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="cover"><img src={`/photos/${v.biz.photo}.jpg`} alt="" /><button type="button" className="dbtn dbtn--sm">Change cover</button></div>
            <div className="dform" style={{ padding: 24 }} onChange={() => setSaved(false)}>
              <div className="logorow"><img src={`/photos/${v.biz.photo}.jpg`} alt="" /><button type="button" className="dbtn dbtn--sm">Change logo</button></div>
              <div className="drow"><label className="dfield">Business name<input defaultValue={v.biz.name} /></label><label className="dfield">Category<select defaultValue={v.biz.category}><option>{v.biz.category}</option></select></label></div>
              <label className="dfield">About your business<textarea rows={3} defaultValue={v.biz.about} /></label>
              <div className="drow"><label className="dfield">Phone<input defaultValue="0809 000 4471" /></label><label className="dfield">WhatsApp<input defaultValue="0809 000 4471" /></label></div>
              <label className="dfield">Address<input defaultValue="Shop 12, Garki Area 11 Shopping Plaza, Abuja" /></label>
            </div>
          </div>
          {v.key === 'teaching' && <TeacherProfilePanel onChange={() => setSaved(false)} />}
          <div className="dpanel">
            <h2>Notifications</h2><p className="dsub">How we tell you about bookings, enquiries and reviews.</p>
            {[['wa', 'New bookings on WhatsApp', 'Instant message for every booking request'], ['mail', 'Enquiries by email', 'A copy of each buyer question'], ['weekly', 'Weekly performance summary', 'Views, enquiries and bookings every Monday']].map(([k, t, s]) => (
              <div key={k} className="dsetrow"><span>{t}<small>{s}</small></span><Toggle on={n[k]} onChange={(v) => setN({ ...n, [k]: v })} label={t} /></div>
            ))}
          </div>
        </div>
        <div className="dcol">
          <div className="dpanel" style={{ display: 'flex', gap: 12 }}>
            <span style={{ color: 'var(--tcm-blue)' }}>✓</span>
            <div><b>Verified business</b><p className="dsub">Approved 14 Mar 2026</p><p className="dsub">Changing your business name, category or address sends your profile for a quick re-check. Your badge stays on while we review.</p></div>
          </div>
          <div className="dpanel dpanel--dark dform">
            <small style={{ color: 'var(--tcm-orange)', fontWeight: 800, letterSpacing: '.18em' }}>CURRENT PLAN</small>
            <h2 style={{ fontSize: 26 }}>Free listing</h2>
            <span className="dash-bar"><i style={{ width: '70%' }} /></span><small>7 of 10 listings used</small>
            <div className="miniplan"><p><b>Premium</b><b>₦50,000 <small>/month</small></b></p><ul><li>Featured badge &amp; priority in search</li><li>Unlimited listings</li><li>Full analytics dashboard</li></ul></div>
            <Link to="/vendor/upgrade" className="btn btn--orange">Upgrade to Premium</Link>
          </div>
          <div className="dpanel">
            <h3>Opening hours</h3>
            {editHours ? (
              <div className="dform">
                <label className="dfield">Mon – Sat<input value={hours.week} onChange={(e) => setHours({ ...hours, week: e.target.value })} /></label>
                <label className="dfield">Sunday<input value={hours.sun} onChange={(e) => setHours({ ...hours, sun: e.target.value })} /></label>
              </div>
            ) : (
              <dl className="kv"><div><dt>Mon – Sat</dt><dd>{hours.week}</dd></div><div><dt>Sunday</dt><dd>{hours.sun}</dd></div></dl>
            )}
            <button type="button" onClick={() => setEditHours(!editHours)} style={{ marginTop: 10, padding: 0, border: 0, background: 'none', fontSize: 13, fontWeight: 700, color: 'var(--tcm-blue)' }}>{editHours ? 'Done ✓' : 'Edit hours →'}</button>
          </div>
        </div>
      </div>
    </>
  )
}

export function VendorUpgrade() {
  const v = useVendor()
  usePageTitle('Upgrade')
  const navigate = useNavigate()
  const [plan, setPlan] = useState('Premium')
  const [paying, setPaying] = useState(false)
  const price = plan === 'Premium' ? 50000 : 100000
  const vat = Math.round(price * 0.075)
  const plans = [
    { n: 'Premium', p: 50000, f: ['Featured badge on listings', 'Priority in search', 'Full analytics dashboard', 'Unlimited listings'] },
    { n: 'Premium Plus', p: 100000, f: ['Everything in Premium', 'Homepage deal slot', 'Top of category pages', 'Dedicated account support'] },
  ]
  return (
    <>
      <Head back={{ to: '/vendor/settings', label: 'Profile & plan' }} title={`Upgrade ${v.biz.name}`} sub="Billed monthly. Cancel anytime from Profile & plan." />
      <div className="dgrid dgrid--main" style={{ gridTemplateColumns: 'minmax(0,1fr) 400px' }}>
        <div className="dcol">
          {plans.map((x) => (
            <button type="button" key={x.n} className={`planpick${plan === x.n ? ' is-on' : ''}`} onClick={() => setPlan(x.n)}>
              <p><i /><b>{x.n}</b><strong>{formatPrice(x.p)} <small>/month</small></strong></p>
              <ul>{x.f.map((f) => <li key={f}>✓ {f}</li>)}</ul>
            </button>
          ))}
        </div>
        <div className="dpanel dpanel--dark dform">
          <small style={{ color: 'var(--tcm-orange)', fontWeight: 800, letterSpacing: '.18em' }}>ORDER SUMMARY</small>
          <dl className="kv" style={{ color: '#fff' }}>
            <div><dt>{plan} · 1 month</dt><dd>{formatPrice(price)}</dd></div>
            <div><dt>VAT (7.5%)</dt><dd>{formatPrice(vat)}</dd></div>
          </dl>
          <p className="dpanel__top" style={{ margin: 0 }}><span>Due today</span><b style={{ fontSize: 28 }}>{formatPrice(price + vat)}</b></p>
          <small>Renews on 9 Jan 2027. You'll pay securely on Paystack with card, bank transfer or USSD.</small>
          <button type="button" className="btn btn--orange" onClick={() => setPaying(true)}>Continue to Paystack →</button>
          <small style={{ textAlign: 'center' }}>We never see or store your card details.</small>
        </div>
      </div>
      {paying && (
        <PayModal
          amount={price + vat}
          title={`${plan} plan · 1 month`}
          onSuccess={() => navigate('/vendor/settings')}
          onFail={() => setPaying(false)}
          onClose={() => setPaying(false)}
        />
      )}
    </>
  )
}
