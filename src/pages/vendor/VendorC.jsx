import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Head, Stat, Tag, Tabs, Toggle } from '../../components/Dash'
import { useVendor } from '../../auth/useVendor'
import { formatPrice } from '../../utils/formatPrice'
import { usePageTitle } from '../../hooks/usePageTitle'

export function VendorLeads() {
  const v = useVendor()
  const V_LEADS = v.data.leads
  usePageTitle(v.words.leads)
  const [tab, setTab] = useState('New (4)')
  const [passed, setPassed] = useState([])
  const tabs = [`New (${V_LEADS.length})`, 'Quoted (1)', 'Won (1)', 'Passed (0)']
  const rows = tab.startsWith('New') ? V_LEADS.filter((l) => !passed.includes(l.id)) : []

  return (
    <>
      <Head eyebrow={v.key === 'teaching' ? 'Student requests' : 'Buyer requests'} title={`${v.words.leads} for you today`} sub={<>Matched to {v.biz.category} in Garki, Wuse 2 and Area 1. <Link to="/vendor/leads/alerts">Change</Link></>}>
        <Link to="/vendor/leads/alerts" className="dbtn">Alert settings</Link>
      </Head>
      <div className="dgrid dgrid--4 mb">
        <Stat variant="dark" label="New leads" value={rows.length || 0} />
        <Stat label="Your avg. reply time" value="38 min" note="Top 20% in your category" tone="up" />
        <Stat label="Quotes won this month" value="3 of 6" />
        <Stat variant="warm" label="Free plan quotes" value="6 / 10" note="Unlimited on Premium" tone="warn" />
      </div>
      <div style={{ marginBottom: 16 }}><Tabs items={tabs} value={tab} onChange={setTab} /></div>
      <div className="dcol">
        {rows.map((l) => (
          <div key={l.id} className="dpanel lead">
            <div>
              <p className="lead__meta"><Tag tone={l.tag === 'Today' ? 'red' : 'blue'}>{l.tag}</Tag> {l.who} · {l.area} · {l.ago}</p>
              <h3>{l.title}</h3>
              <p className="lead__meta">Budget {l.budget} · {l.sent} · {l.closes}{l.extra && <> · <b style={{ color: 'var(--tcm-danger)' }}>{l.extra}</b></>}</p>
            </div>
            <div className="lead__btns">
              <Link to={`/vendor/leads/${l.id}`} className="btn btn--orange">Send quote</Link>
              <button type="button" className="btn btn--outline" onClick={() => setPassed([...passed, l.id])}>Pass</button>
            </div>
          </div>
        ))}
        {rows.length === 0 && <div className="dpanel" style={{ textAlign: 'center', color: 'var(--tcm-muted)' }}>Nothing in this list right now.</div>}
      </div>
      <p className="dnote">Buyer phone numbers are shared only when a buyer accepts your quote. Leads that ask for payment outside a booking can be reported.</p>
    </>
  )
}

export function VendorLeadAlerts() {
  const v = useVendor()
  usePageTitle('Lead alerts')
  const [areas, setAreas] = useState(['Garki', 'Wuse 2', 'Area 1'])
  const [on, setOn] = useState({ instant: true, brief: true, email: false })
  const [saved, setSaved] = useState(false)
  const toggleArea = (a) => { setAreas(areas.includes(a) ? areas.filter((x) => x !== a) : [...areas, a]); setSaved(false) }

  return (
    <>
      <Head back={{ to: '/vendor/leads', label: 'Leads' }} title="Lead alerts" sub="Only get requests you can actually take. Fewer, better leads means faster replies and more wins." />
      <div className="dgrid dgrid--main" style={{ gridTemplateColumns: 'minmax(0,1fr) 400px' }}>
        <div className="dcol">
          <div className="dpanel dform">
            <div><h2>What you take on</h2><p className="dsub">Categories you're verified for.</p>
              <div className="dchips" style={{ marginTop: 12 }}>{['Electronics & Gadgets', 'Phone repairs', 'Accessories'].map((c) => <button key={c} type="button" className="is-on">{c}</button>)}</div></div>
            <div><h2>Where you serve</h2><p className="dsub">Buyers in these areas will see you.</p>
              <div className="dchips" style={{ marginTop: 12 }}>{['Garki', 'Wuse 2', 'Area 1', 'Maitama', 'Jabi', 'Gwarinpa'].map((a) => <button key={a} type="button" className={areas.includes(a) ? 'is-on' : ''} onClick={() => toggleArea(a)}>{a}</button>)}</div></div>
            <label className="dfield">Skip requests with budgets under<select><option>₦10,000</option><option>₦25,000</option><option>₦50,000</option></select></label>
          </div>
          <div className="dpanel">
            <h2>How we reach you</h2>
            {[['instant', 'New leads, instantly', 'A WhatsApp message for each matching request'], ['brief', 'Morning brief', 'One summary of yesterday and today’s leads'], ['email', 'Email copy of leads', 'Useful if your team shares one inbox']].map(([k, t, s]) => (
              <div key={k} className="dsetrow"><span>{t}<small>{s}</small></span><Toggle on={on[k]} onChange={(v) => { setOn({ ...on, [k]: v }); setSaved(false) }} label={t} /></div>
            ))}
            <div className="drow" style={{ marginTop: 8 }}>
              <label className="dfield">Quiet hours from<select><option>9:00 PM</option><option>10:00 PM</option></select></label>
              <label className="dfield">to<select><option>7:00 AM</option><option>8:00 AM</option></select></label>
            </div>
            <label className="dfield" style={{ marginTop: 16, maxWidth: 220 }}>Max alerts a day<select><option>10</option><option>20</option><option>5</option></select></label>
          </div>
          <div><button type="button" className="btn btn--orange" style={{ width: 'auto' }} onClick={() => setSaved(true)}>{saved ? 'Saved ✓' : 'Save alert settings'}</button></div>
        </div>
        <div className="dcol">
          <small className="eyebrow">Morning brief preview</small>
          <div className="phone">
            <div className="phone__msg">
              <b>The Contour Marketing</b>
              <p>Good morning, {v.biz.name}<br />Yesterday: 96 profile views · 3 enquiries · 1 booking.</p>
              <p>{v.data.leads.length} new {v.words.leads.toLowerCase()} match you, including “{v.data.leads[0].title.slice(0, 48)}…” ({v.data.leads[0].budget}, {v.data.leads[0].area}).</p>
              <p>To do: confirm Kene's booking for Friday.</p>
              <small>7:30 AM</small>
            </div>
            <Link to="/vendor/leads" className="phone__btn">See leads</Link>
            <Link to="/vendor/bookings" className="phone__btn">Confirm booking</Link>
          </div>
          <p className="dnote">Sent once a day at 7:30 AM, never during quiet hours. Vendors can stop at any time by replying STOP.</p>
        </div>
      </div>
    </>
  )
}

export function VendorSendQuote() {
  const { id } = useParams()
  const navigate = useNavigate()
  const v = useVendor()
  const V_LEADS = v.data.leads
  const lead = V_LEADS.find((l) => l.id === id) || V_LEADS[0]
  usePageTitle('Send a quote')
  const [price, setPrice] = useState(v.quotePrice)
  const [inc, setInc] = useState(['Gift wrapping', 'Free delivery'])
  const [sent, setSent] = useState(false)
  const [dep, setDep] = useState(30)
  const events = v.category === 'Events & Entertainment'
  const [att, setAtt] = useState(0)
  const ATT = v.quoteAttach
  const opts = ['Gift wrapping', 'Free delivery', 'Warranty', 'Invoice for company']
  const flip = (o) => setInc(inc.includes(o) ? inc.filter((x) => x !== o) : [...inc, o])

  if (sent) {
    return (
      <div className="dpanel" style={{ maxWidth: 520, margin: '40px auto', textAlign: 'center' }}>
        <h1 style={{ fontSize: 30 }}>Quote sent ✓</h1>
        <p className="dsub" style={{ margin: '12px 0 24px' }}>{lead.who} will see your {formatPrice(Number(price) || 0)} quote{events ? ` with a ${dep}% deposit (${formatPrice(Math.round((Number(price) || 0) * dep / 100))}) to hold the date` : ''} and can accept it. We'll message you on WhatsApp the moment they reply.</p>
        <button type="button" className="btn btn--orange" onClick={() => navigate('/vendor/leads')}>Back to leads</button>
      </div>
    )
  }

  return (
    <>
      <Head back={{ to: '/vendor/leads', label: 'Leads' }} title="Send a quote" />
      <div className="dgrid dgrid--main" style={{ gridTemplateColumns: '360px minmax(0,1fr)' }}>
        <div className="dpanel dpanel--dark dform">
          <p style={{ margin: 0 }}><Tag tone="orange">Today</Tag> <small>{lead.id} · {lead.ago}</small></p>
          <h2 style={{ fontSize: 24, lineHeight: 1.2 }}>{lead.title}</h2>
          <dl className="kv" style={{ color: '#fff' }}>
            <div><dt>Buyer</dt><dd>{lead.who} · {lead.area}</dd></div>
            <div><dt>Budget</dt><dd>{lead.budget}</dd></div>
            <div><dt>Quotes so far</dt><dd>{lead.sent.split(' ')[0]} of 5</dd></div>
            <div><dt>Buyer status</dt><dd style={{ color: '#8fb4ff' }}>Phone verified ●</dd></div>
          </dl>
          <p style={{ fontSize: 12 }}>You'll get {lead.who.split(' ')[0]}'s number if he accepts your quote. Don't ask buyers to pay before a booking is confirmed.</p>
        </div>
        <form className="dpanel dform" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          <h2>Your quote</h2>
          <div className="drow">
            <label className="dfield">Total price (₦)<input inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} style={{ borderColor: 'var(--tcm-blue)' }} /></label>
            {events && (
              <label className="dfield">Deposit to hold the date
                <select value={dep} onChange={(e) => setDep(Number(e.target.value))}>
                  <option value={30}>30%</option><option value={50}>50%</option><option value={100}>Full payment</option>
                </select>
                <small className="dnote">Customer pays {formatPrice(Math.round((Number(price) || 0) * dep / 100))} now. The rest is due before the event.</small>
              </label>
            )}
            <label className="dfield">Ready by<select><option>Fri, 11 Dec (pickup or delivery)</option><option>Sat, 12 Dec</option></select></label>
          </div>
          <div className="dfield">What's included<div className="dchips">{opts.map((o) => <button key={o} type="button" className={inc.includes(o) ? 'is-on' : ''} onClick={() => flip(o)}>{o}</button>)}</div></div>
          <label className="dfield">Message to {lead.who.split(' ')[0]}<textarea rows={4} defaultValue={v.quoteMsg} /></label>
          <div className="attached"><img src={`/photos/${ATT[att][2]}.jpg`} alt="" /><span><b>Attached listing: {ATT[att][0]}</b><small>{ATT[att][1]} · buyer can view photos and reviews</small></span><button type="button" onClick={() => setAtt((att + 1) % ATT.length)} style={{ padding: 0, border: 0, background: 'none', fontSize: 12, fontWeight: 700, color: 'var(--tcm-blue)' }}>Change</button></div>
          <p className="dnote" style={{ margin: 0 }}>Phone numbers and links in messages are hidden. You can edit your quote until {lead.who.split(' ')[0]} opens it.</p>
          <button type="submit" className="btn btn--orange" disabled={!(Number(price) > 0)}>Send quote · {formatPrice(Number(price) || 0)}</button>
          <p className="dnote dnote--center" style={{ margin: 0 }}>Uses 1 of your 4 remaining free quotes this month.</p>
        </form>
      </div>
    </>
  )
}
