import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Head, Tag, Toggle } from '../../components/Dash'
import { useVendor } from '../../auth/useVendor'
import { WEEK_DEFAULT, PORTFOLIO_SAMPLE } from '../../data/vendorTypes'
import { usePageTitle } from '../../hooks/usePageTitle'

// Weekly hours, days off and booking rules. Used by services, teaching and "both".
export function VendorAvailability() {
  usePageTitle('Availability')
  const v = useVendor()
  const [week, setWeek] = useState(WEEK_DEFAULT)
  const [off, setOff] = useState(['Fri, 25 Dec', 'Fri, 1 Jan'])
  const [day, setDay] = useState('')
  const [saved, setSaved] = useState(false)
  const patch = (i, p) => { setWeek(week.map((w, j) => (j === i ? { ...w, ...p } : w))); setSaved(false) }
  const teach = v.key === 'teaching'

  return (
    <>
      <Head eyebrow="Calendar" title="Availability" sub={teach ? 'Buyers can only book lessons inside these hours.' : 'Clients can only book appointments inside these hours.'}>
        <button type="button" className="dbtn dbtn--orange" onClick={() => setSaved(true)}>{saved ? 'Saved ✓' : 'Save hours'}</button>
      </Head>
      <div className="dgrid dgrid--main">
        <div className="dpanel">
          <h2 className="mb">Weekly hours</h2>
          <div className="dcol">
            {week.map((w, i) => (
              <div key={w.d} className="drow" style={{ alignItems: 'center', gridTemplateColumns: '120px 60px 1fr 1fr' }}>
                <b>{w.d}</b>
                <Toggle on={w.on} onChange={() => patch(i, { on: !w.on })} label={`${w.d} open`} />
                {w.on
                  ? <><label className="dfield"><input type="time" value={w.from} onChange={(e) => patch(i, { from: e.target.value })} aria-label={`${w.d} from`} /></label>
                    <label className="dfield"><input type="time" value={w.to} onChange={(e) => patch(i, { to: e.target.value })} aria-label={`${w.d} to`} /></label></>
                  : <span className="dsub" style={{ gridColumn: 'span 2' }}>Closed</span>}
              </div>
            ))}
          </div>
        </div>
        <div className="dcol">
          <div className="dpanel dform">
            <h2>Days off</h2>
            <div className="dchips">{off.map((d) => <button key={d} type="button" className="is-on" onClick={() => setOff(off.filter((x) => x !== d))}>{d} ✕</button>)}</div>
            <div className="drow">
              <label className="dfield">Add a day off<input value={day} onChange={(e) => setDay(e.target.value)} placeholder="e.g. Sat, 2 Jan" /></label>
              <button type="button" className="dbtn" onClick={() => { if (day.trim()) { setOff([...off, day.trim()]); setDay('') } }}>Add</button>
            </div>
          </div>
          <div className="dpanel dform">
            <h2>Booking rules</h2>
            <label className="dfield">Gap between {teach ? 'lessons' : 'clients'}<select><option>15 minutes</option><option>None</option><option>30 minutes</option></select></label>
            <label className="dfield">Earliest a buyer can book<select><option>2 hours ahead</option><option>Same day</option><option>1 day ahead</option></select></label>
            <label className="dfield">Furthest ahead<select><option>30 days</option><option>14 days</option><option>60 days</option></select></label>
          </div>
        </div>
      </div>
    </>
  )
}

// Photos of past work. Services and "both" only.
export function VendorPortfolio() {
  usePageTitle('Portfolio')
  const v = useVendor()
  const [items, setItems] = useState(PORTFOLIO_SAMPLE[v.key] || [])
  return (
    <>
      <Head eyebrow="Show your work" title="Portfolio" sub="Photos of past work are the first thing clients look at before they book.">
        <button type="button" className="dbtn dbtn--orange" onClick={() => setItems([...items, ['New photo', v.biz.photo]])}>+ Add photo</button>
      </Head>
      {items.length === 0 && <div className="dpanel"><p className="dsub">No photos yet. Add your best work.</p></div>}
      <div className="dgrid dgrid--3">
        {items.map(([cap, ph], i) => (
          <div key={`${cap}${i}`} className="dpanel" style={{ padding: 10 }}>
            <img src={`/photos/${ph}.jpg`} alt="" style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: 10 }} />
            <p className="dpanel__top" style={{ margin: '10px 0 0' }}><b>{cap}</b><button type="button" className="iconbtn" aria-label="Remove" onClick={() => setItems(items.filter((_, j) => j !== i))}>✕</button></p>
          </div>
        ))}
      </div>
      <p className="dnote">Show at least 6 photos. Do not include photos of clients without asking them first.</p>
    </>
  )
}

// Teachers only: everyone you currently teach.
export function VendorStudents() {
  usePageTitle('Students')
  const v = useVendor()
  const list = v.data.students || []
  const [sel, setSel] = useState(list[0]?.id)
  const st = list.find((x) => x.id === sel) || list[0]
  if (!st) return <Head title="Students" sub="Students appear here after their first session." />
  return (
    <>
      <Head eyebrow="Your classroom" title="Students" sub={`${list.length} students you are teaching right now.`} />
      <div className="dgrid dgrid--main" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)' }}>
        <div className="dcol">
          {list.map((x) => (
            <button type="button" key={x.id} className={`bk${x.id === sel ? ' is-on' : ''}`} onClick={() => setSel(x.id)}>
              <i style={{ width: 44, height: 44, borderRadius: 99, background: 'var(--tcm-blue)', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 800 }}>{x.name[0]}</i>
              <span><b>{x.name}</b><small>{x.level} · {x.subject}</small></span>
              <span className="bk__r"><b>{x.sessions} sessions</b><Tag>{x.next.split(' · ')[0]}</Tag></span>
            </button>
          ))}
        </div>
        <div className="dpanel dform">
          <h2>{st.name}</h2>
          <dl className="kv">
            <div><dt>Level</dt><dd>{st.level}</dd></div>
            <div><dt>Subject</dt><dd>{st.subject}</dd></div>
            <div><dt>Sessions taught</dt><dd>{st.sessions}</dd></div>
            <div><dt>Next session</dt><dd>{st.next}</dd></div>
            <div><dt>Parent / contact</dt><dd>{st.parent}</dd></div>
          </dl>
          <div className="note-box"><small>Your progress note</small>{st.note}</div>
          <div className="drow">
            <Link to="/vendor/bookings" className="btn btn--orange">See sessions</Link>
            <a href="https://wa.me/2349026125502" className="btn btn--dark">WhatsApp parent</a>
          </div>
        </div>
      </div>
    </>
  )
}
