import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Head, Stat, Tag } from '../../components/Dash'
import { DELIVERY_JOBS, DELIVERY_RIDERS, DELIVERY_STAGES, DELIVERY_PLACES as PLACES } from '../../data/vendorTypes'
import { usePageTitle } from '../../hooks/usePageTitle'

const money = (n) => `₦${n.toLocaleString('en-NG')}`
const NEXT = { new: 'pickedup', pickedup: 'transit', transit: 'delivered' }
const ACTION = { new: 'Assign & pick up', pickedup: 'Start trip', transit: 'Confirm delivery' }
const TONE = { Available: 'green', 'On a job': 'blue', 'Off duty': 'amber' }


function DispatchMap({ jobs, riders }) {
  const active = jobs.filter((j) => j.stage !== 'delivered')
  return (
    <svg viewBox="0 0 360 270" role="img" aria-label="Map of active deliveries" className="dmap">
      <rect width="360" height="270" rx="18" fill="#EEF3FF" />
      <path d="M10 210 C80 190 120 150 180 140 S300 90 350 40" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M40 40 C100 70 140 110 200 175 S280 230 300 250" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M20 120 L340 150" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />
      {Object.entries(PLACES).map(([n, [x, y]]) => (<g key={n}><circle cx={x} cy={y} r="3" fill="#9AA7C7" /><text x={x + 7} y={y + 4} fontSize="10" fill="#5B6785" fontWeight="600">{n}</text></g>))}
      {active.map((j) => { const [x1, y1] = PLACES[j.from]; const [x2, y2] = PLACES[j.to]; const on = j.stage !== 'new'; return (
        <g key={j.id}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={on ? '#1750EB' : '#FD8F14'} strokeWidth="2.5" strokeDasharray={on ? '0' : '5 4'} />
          <circle cx={x1} cy={y1} r="6" fill="#0A0A0A" />
          <circle cx={x2} cy={y2} r="6" fill={on ? '#1750EB' : '#FD8F14'} stroke="#fff" strokeWidth="2" />
        </g>) })}
      {riders.filter((r) => r.status === 'Available').slice(0, 2).map((r, i) => (<g key={r.id}><circle cx={[150, 250][i]} cy={[190, 120][i]} r="5" fill="#12805c" stroke="#fff" strokeWidth="2" /></g>))}
    </svg>
  )
}

// The delivery dashboard home: every job moves left to right until the customer confirms it.
export function DeliveryOverview() {
  usePageTitle('Dispatch board')
  const [jobs, setJobs] = useState(DELIVERY_JOBS)
  const [pick, setPick] = useState({})
  const [codes, setCodes] = useState({})
  const [bad, setBad] = useState('')
  const available = DELIVERY_RIDERS.filter((r) => r.status === 'Available')
  const todayEarn = jobs.filter((j) => j.stage === 'delivered').reduce((n, j) => n + j.price, 0)
  const count = (st) => jobs.filter((j) => j.stage === st).length

  const advance = (j) => {
    if (j.stage === 'new' && !(pick[j.id] || j.rider)) { setBad(j.id); return }
    if (j.stage === 'transit' && (codes[j.id] || '').trim() !== j.code.slice(-4)) { setBad(j.id); return }
    setBad('')
    setJobs(jobs.map((x) => (x.id === j.id ? { ...x, stage: NEXT[x.stage], rider: x.rider || pick[x.id], eta: x.stage === 'transit' ? 'Delivered just now' : x.stage === 'new' ? 'Rider heading to pickup' : 'Arrives in 15 min' } : x)))
  }

  return (
    <>
      <Head eyebrow="Wednesday, 9 December" title="Dispatch board" sub="Every job from request to delivered. Move each one along as it happens.">
        <Link to="/vendor/riders" className="btn btn--dark">Manage riders</Link>
        <Link to="/vendor/listings/new" className="btn btn--orange">+ Add service</Link>
      </Head>

      <div className="dgrid dgrid--4 mb">
        <Stat variant="blue" label="Jobs today" value={jobs.length} note={`${count('new')} waiting for a rider`} />
        <Stat label="On the road" value={count('pickedup') + count('transit')} note="Picked up or on the way" tone="warn" />
        <Stat label="Delivered" value={count('delivered')} note="Customer confirmed" tone="up" />
        <Stat label="Earned today" value={money(todayEarn)} note="Before 10% platform fee" />
      </div>

      <div className="djobs mb">
          {DELIVERY_STAGES.map(([key, label]) => (
            <section key={key} className="djobs__col" aria-label={label}>
              <h3>{label} <span>{count(key)}</span></h3>
              {jobs.filter((j) => j.stage === key).map((j) => (
                <article key={j.id} className="djob">
                  <p className="djob__top"><b>{j.title}</b><Tag tone={j.vehicle === 'Van' ? 'black' : j.vehicle === 'Car' ? 'blue' : 'orange'}>{j.vehicle}</Tag></p>
                  <p className="djob__route"><span>{j.from}</span><i>→</i><span>{j.to}</span></p>
                  <small>{j.customer} · {j.km} km · <b>{money(j.price)}</b></small>
                  <small className="djob__eta">{j.eta}</small>
                  {j.note && <small className="djob__note">“{j.note}”</small>}
                  {key === 'new' && (
                    <select aria-label={`Rider for ${j.id}`} value={pick[j.id] || ''} onChange={(e) => setPick({ ...pick, [j.id]: e.target.value })}>
                      <option value="">Choose a rider…</option>
                      {[...available].sort((a, b) => (b.vehicle === j.vehicle) - (a.vehicle === j.vehicle)).map((r) => <option key={r.id}>{r.name} · {r.vehicle}</option>)}
                    </select>
                  )}
                  {key !== 'new' && j.rider && <small>Rider: <b>{j.rider}</b></small>}
                  {key === 'transit' && (
                    <label className="djob__code">Customer’s delivery code
                      <input inputMode="numeric" maxLength={4} placeholder={`Ask the customer (demo: ${j.code.slice(-4)})`} value={codes[j.id] || ''} onChange={(e) => setCodes({ ...codes, [j.id]: e.target.value })} />
                    </label>
                  )}
                  {bad === j.id && <small className="djob__err" role="alert">{key === 'new' ? 'Choose a rider first.' : 'That code is not right. Ask the customer again.'}</small>}
                  {NEXT[key] && <button type="button" className={key === 'transit' ? 'dbtn dbtn--orange' : 'dbtn'} onClick={() => advance(j)}>{ACTION[key]}</button>}
                  {key === 'delivered' && <small style={{ color: 'var(--tcm-success)', fontWeight: 700 }}>✓ Proof: customer code confirmed</small>}
                </article>
              ))}
              {count(key) === 0 && <p className="djobs__empty">Nothing here</p>}
            </section>
          ))}
      </div>

      <div className="dgrid dgrid--2 mb">
          <div className="dpanel">
            <div className="dpanel__top"><h2>Live map</h2><small className="dsub">Sample view</small></div>
            <DispatchMap jobs={jobs} riders={DELIVERY_RIDERS} />
            <p className="dnote" style={{ margin: '10px 0 0' }}>Black dot: pickup. Colour dot: drop-off. Orange is waiting for a rider, blue is moving. Green dots are free riders.</p>
          </div>
          <div className="dpanel">
            <div className="dpanel__top"><h2>Riders</h2><Link to="/vendor/riders">Manage →</Link></div>
            <div className="dcol">
              {DELIVERY_RIDERS.slice(0, 4).map((r) => (
                <div key={r.id} className="dthumb"><i className="stu__av">{r.name[0]}</i><span>{r.name}<small>{r.vehicle} · {r.status === 'On a job' ? r.job.split(' · ')[1] : r.status}</small></span><Tag tone={TONE[r.status]}>{r.status}</Tag></div>
              ))}
            </div>
          </div>
      </div>
    </>
  )
}

// Riders and drivers: who is working, on what, and how they are doing.
export function VendorRiders() {
  usePageTitle('Riders')
  const [riders, setRiders] = useState(DELIVERY_RIDERS)
  const [f, setF] = useState({ name: '', vehicle: 'Bike', plate: '', phone: '' })
  const [adding, setAdding] = useState(false)
  const cycle = (r) => setRiders(riders.map((x) => (x.id === r.id && x.status !== 'On a job' ? { ...x, status: x.status === 'Available' ? 'Off duty' : 'Available' } : x)))
  const add = (e) => {
    e.preventDefault()
    setRiders([...riders, { id: Date.now(), ...f, status: 'Off duty', job: '', today: 0, rating: 5, name: f.name.trim() }])
    setF({ name: '', vehicle: 'Bike', plate: '', phone: '' }); setAdding(false)
  }
  const n = (st) => riders.filter((r) => r.status === st).length

  return (
    <>
      <Head eyebrow="Your fleet" title="Riders" sub="Add the people who deliver for you, and see who is free right now.">
        <button type="button" className="dbtn dbtn--orange" onClick={() => setAdding(!adding)}>{adding ? 'Cancel' : '+ Add rider'}</button>
      </Head>
      <div className="dgrid dgrid--4 mb">
        <Stat variant="blue" label="Riders" value={riders.length} note="Bikes, cars and vans" />
        <Stat label="Available" value={n('Available')} note="Ready for a job" tone="up" />
        <Stat label="On a job" value={n('On a job')} note="Out delivering" />
        <Stat label="Deliveries today" value={riders.reduce((a, r) => a + r.today, 0)} note="Across all riders" />
      </div>
      {adding && (
        <form className="dpanel dform mb" onSubmit={add}>
          <h2>New rider</h2>
          <div className="drow">
            <label className="dfield">Full name<input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required /></label>
            <label className="dfield">Phone<input value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} required inputMode="tel" /></label>
          </div>
          <div className="drow">
            <label className="dfield">Vehicle<select value={f.vehicle} onChange={(e) => setF({ ...f, vehicle: e.target.value })}><option>Bike</option><option>Car</option><option>Van</option></select></label>
            <label className="dfield">Plate number<input value={f.plate} onChange={(e) => setF({ ...f, plate: e.target.value })} required /></label>
          </div>
          <p className="dnote" style={{ margin: 0 }}>Every new rider is checked by our team (ID and vehicle papers) before they can take jobs.</p>
          <button type="submit" className="btn btn--orange">Save rider</button>
        </form>
      )}
      <div className="dpanel" style={{ padding: 8 }}>
        <div className="dscroll">
          <table className="dtable">
            <thead><tr><th>Rider</th><th>Vehicle</th><th>Status</th><th>Current job</th><th className="num">Today</th><th className="num">Rating</th><th /></tr></thead>
            <tbody>
              {riders.map((r) => (
                <tr key={r.id}>
                  <td><div className="dthumb"><i className="stu__av">{r.name[0]}</i><span><b>{r.name}</b><small>{r.phone}</small></span></div></td>
                  <td>{r.vehicle}<small style={{ display: 'block', color: 'var(--tcm-muted)' }}>{r.plate}</small></td>
                  <td><Tag tone={TONE[r.status]}>{r.status}</Tag></td>
                  <td style={{ fontSize: 13 }}>{r.job || '—'}</td>
                  <td className="num">{r.today}</td>
                  <td className="num">★ {r.rating}</td>
                  <td className="num">{r.status !== 'On a job' && <button type="button" className="dbtn" onClick={() => cycle(r)}>{r.status === 'Available' ? 'Go off duty' : 'Go available'}</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
