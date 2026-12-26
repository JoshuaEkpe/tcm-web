import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Head, Stat, Tag, Toggle } from '../../components/Dash'
import { D } from '../../components/DashIcons'
import { useVendor } from '../../auth/useVendor'
import { WEEK_DEFAULT, PORTFOLIO_SAMPLE, DELIVERY_RATES } from '../../data/vendorTypes'
import { TEACHER_INFO } from '../../data/details'
import { usePageTitle } from '../../hooks/usePageTitle'

// Riders and movers: an on-demand switch, zones and distance pricing.
function DeliveryAvailability() {
  usePageTitle('Availability & pricing')
  const [online, setOnline] = useState(true)
  const [zones, setZones] = useState(['Wuse 2', 'Maitama', 'Garki', 'Jabi', 'Gwarinpa'])
  const [zone, setZone] = useState('')
  const [rates, setRates] = useState(DELIVERY_RATES)
  const [km, setKm] = useState('8')
  const [pick, setPick] = useState('Bike')
  const [saved, setSaved] = useState(false)
  const rate = rates.find((r) => r.v === pick)
  const quote = Math.max(rate.min, rate.base + (Number(km) || 0) * rate.km)
  const edit = (i, k, val) => { setRates(rates.map((r, j) => (j === i ? { ...r, [k]: Number(val) || 0 } : r))); setSaved(false) }
  const money = (n) => `₦${n.toLocaleString('en-NG')}`

  return (
    <>
      <Head eyebrow="On demand" title="Availability & pricing" sub="Tell customers when you can take jobs, where you go, and what each trip costs.">
        <button type="button" className="dbtn dbtn--orange" onClick={() => setSaved(true)}>{saved ? 'Saved ✓' : 'Save changes'}</button>
      </Head>
      <div className={`dpanel mb ${online ? 'dpanel--dark' : ''}`}>
        <div className="dpanel__top" style={{ margin: 0 }}>
          <div><h2>{online ? 'You are available now' : 'You are offline'}</h2><p className="dsub" style={{ color: online ? '#cfcfcf' : undefined }}>{online ? 'New jobs in your zones are sent to you straight away.' : 'You will not get new jobs until you switch back on.'}</p></div>
          <Toggle on={online} onChange={() => setOnline(!online)} label="Available now" />
        </div>
      </div>
      <div className="dgrid dgrid--main">
        <div className="dcol">
          <div className="dpanel dform">
            <h2>Pricing by distance</h2>
            <p className="dnote" style={{ margin: 0 }}>Price = base fee + rate per km, never below the minimum.</p>
            <div className="dscroll"><table className="dtable">
              <thead><tr><th>Vehicle</th><th>Base fee (₦)</th><th>Per km (₦)</th><th>Minimum (₦)</th></tr></thead>
              <tbody>{rates.map((r, i) => (
                <tr key={r.v}><td><b>{r.v}</b></td>
                  {['base', 'km', 'min'].map((k) => <td key={k}><input className="dcell" inputMode="numeric" value={r[k]} onChange={(e) => edit(i, k, e.target.value)} aria-label={`${r.v} ${k}`} /></td>)}
                </tr>))}</tbody>
            </table></div>
          </div>
          <div className="dpanel dform">
            <h2>Try a price</h2>
            <div className="drow">
              <label className="dfield">Vehicle<select value={pick} onChange={(e) => setPick(e.target.value)}>{rates.map((r) => <option key={r.v}>{r.v}</option>)}</select></label>
              <label className="dfield">Distance (km)<input inputMode="decimal" value={km} onChange={(e) => setKm(e.target.value)} /></label>
            </div>
            <dl className="kv kv--box"><div><dt>Customer pays</dt><dd style={{ fontSize: 20 }}>{money(quote)}</dd></div></dl>
          </div>
        </div>
        <div className="dcol">
          <div className="dpanel dform">
            <h2>Zones you cover</h2>
            <div className="dchips">{zones.map((z) => <button key={z} type="button" className="is-on" onClick={() => { setZones(zones.filter((x) => x !== z)); setSaved(false) }}>{z} ✕</button>)}</div>
            <div className="drow">
              <label className="dfield">Add a zone<input value={zone} onChange={(e) => setZone(e.target.value)} placeholder="e.g. Kubwa" /></label>
              <button type="button" className="dbtn" style={{ alignSelf: 'end', height: 44 }} onClick={() => { if (zone.trim()) { setZones([...zones, zone.trim()]); setZone(''); setSaved(false) } }}>Add</button>
            </div>
          </div>
          <div className="dpanel dform">
            <h2>Job rules</h2>
            <label className="dfield">Accept a new job within<select><option>10 minutes</option><option>5 minutes</option><option>20 minutes</option></select></label>
            <label className="dfield">Furthest trip<select><option>40 km</option><option>25 km</option><option>60 km</option></select></label>
            <label className="dfield">Waiting time included<select><option>10 minutes</option><option>5 minutes</option><option>15 minutes</option></select></label>
          </div>
        </div>
      </div>
    </>
  )
}

// Weekly hours, days off and booking rules. Used by services, teaching and "both".
export function VendorAvailability() {
  const v = useVendor()
  if (v.key === 'delivery') return <DeliveryAvailability />
  return <HoursAvailability v={v} />
}

function HoursAvailability({ v }) {
  usePageTitle('Availability')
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
              <button type="button" className="dbtn" style={{ alignSelf: 'end', height: 44 }} onClick={() => { if (day.trim()) { setOff([...off, day.trim()]); setDay('') } }}>Add</button>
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

// Teachers only: everyone you currently teach, with progress, attendance and lesson notes.
const FLAG_TONE = { Active: 'green', New: 'blue', 'Exam in 5 weeks': 'amber', 'Missed 2 lessons': 'red' }

export function VendorStudents() {
  usePageTitle('Students')
  const v = useVendor()
  const [students, setStudents] = useState(v.data.students || [])
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('All')
  const [sel, setSel] = useState((v.data.students || [])[0]?.id)
  const [draft, setDraft] = useState('')
  const [sent, setSent] = useState(false)

  if (students.length === 0) return <Head title="Students" sub="Students appear here after their first session." />

  const levels = ['All', 'Primary', 'JSS', 'SS', 'Adult']
  const rows = students.filter((x) => (filter === 'All' || x.level.startsWith(filter)) && `${x.name} ${x.subject}`.toLowerCase().includes(q.toLowerCase()))
  const st = students.find((x) => x.id === sel) || students[0]
  const totalSessions = students.reduce((n, x) => n + x.sessions, 0)
  const attendance = Math.round((students.reduce((n, x) => n + x.attended, 0) / totalSessions) * 100)
  const avg = Math.round(students.reduce((n, x) => n + x.progress, 0) / students.length)
  const today = students.filter((x) => x.next.startsWith('Today')).length

  const addNote = () => {
    if (!draft.trim()) return
    setStudents(students.map((x) => (x.id === st.id ? { ...x, history: [['Just now', 'Progress note', draft.trim()], ...x.history] } : x)))
    setDraft(''); setSent(true); setTimeout(() => setSent(false), 2200)
  }

  return (
    <>
      <Head eyebrow="Your classroom" title="Students" sub="Who you teach, how they are doing, and what to cover next.">
        <label className="dsearch"><D name="search" size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search students" /></label>
      </Head>

      <div className="dgrid dgrid--4 mb">
        <Stat variant="blue" label="Active students" value={students.length} note="1 new this month" />
        <Stat label="Sessions taught" value={totalSessions} note="All time" />
        <Stat label="Attendance" value={`${attendance}%`} note="Lessons attended" tone="up" />
        <Stat label="Average progress" value={`${avg}%`} note={today ? `${today} lesson today` : 'No lesson today'} />
      </div>

      <div style={{ marginBottom: 16 }}><div className="dchips">{levels.map((l) => <button key={l} type="button" className={filter === l ? 'is-on' : ''} onClick={() => setFilter(l)}>{l}</button>)}</div></div>

      <div className="dgrid dgrid--main" style={{ gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,1fr)' }}>
        <div className="dcol">
        <div className="dpanel" style={{ padding: 8 }}>
          <div className="dscroll">
            <table className="dtable">
              <thead><tr><th>Student</th><th>Progress</th><th>Attendance</th><th>Next lesson</th></tr></thead>
              <tbody>
                {rows.map((x) => (
                  <tr key={x.id} onClick={() => setSel(x.id)} style={{ cursor: 'pointer', background: x.id === st.id ? 'var(--tcm-blue-tint)' : undefined }}>
                    <td>
                      <div className="dthumb">
                        <i className="stu__av">{x.name[0]}</i>
                        <span><b>{x.name}</b><small>{x.level} · {x.subject}</small></span>
                      </div>
                    </td>
                    <td style={{ minWidth: 110 }}><b>{x.progress}%</b><span className="meter" style={{ marginTop: 6 }}><i style={{ width: `${x.progress}%` }} /></span></td>
                    <td>{x.attended}/{x.sessions}</td>
                    <td><b style={{ fontSize: 13 }}>{x.next.split(' · ')[0]}</b><small style={{ display: 'block', color: 'var(--tcm-muted)' }}>{x.next.split(' · ')[1]}</small></td>
                  </tr>
                ))}
                {rows.length === 0 && <tr><td colSpan="4" style={{ textAlign: 'center', color: 'var(--tcm-muted)' }}>No student matches.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
          <div className="dpanel">
            <h2 className="mb">Lesson notes</h2>
            <div className="dform">
              <textarea rows={2} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={`Write a progress note for ${st.name.split(' ')[0]}…`} />
              <button type="button" className="btn btn--orange" onClick={addNote}>{sent ? 'Note saved ✓' : 'Save note'}</button>
              <p className="dnote" style={{ margin: 0 }}>{st.parent === 'Self' ? 'The student can see this note.' : 'The parent can see this note.'}</p>
            </div>
            <ol className="stu__log">
              {st.history.map(([d, t, n], i) => <li key={i}><i /><span><b>{t}</b><small>{d}</small><em>{n}</em></span></li>)}
            </ol>
          </div>
        </div>

        <div className="dcol">
          <div className="dpanel">
            <div className="stu__top">
              <i className="stu__av stu__av--lg">{st.name[0]}</i>
              <span><h2>{st.name}</h2><small>{st.level} · {st.subject} · {st.mode}</small></span>
              <Tag tone={FLAG_TONE[st.flag]}>{st.flag}</Tag>
            </div>
            <dl className="kv" style={{ marginTop: 14 }}>
              <div><dt>Parent / contact</dt><dd>{st.parent} · {st.phone}</dd></div>
              <div><dt>Student since</dt><dd>{st.since}</dd></div>
              <div><dt>Next lesson</dt><dd>{st.next}</dd></div>
            </dl>
            <div className="drow" style={{ marginTop: 14 }}>
              <Link to="/vendor/enquiries" className="btn btn--orange">Message</Link>
              <a href="https://wa.me/2349026125502" className="btn btn--dark">WhatsApp</a>
            </div>
          </div>

          <div className="dpanel">
            <div className="dpanel__top"><h2>Topic progress</h2><b style={{ color: 'var(--tcm-blue)' }}>{st.progress}%</b></div>
            <div className="dcol">
              {st.topics.map(([t, n]) => (
                <div key={t} className="src"><p><span>{t}</span><b>{n}%</b></p><span className="meter"><i style={{ width: `${n}%`, background: n < 50 ? 'var(--tcm-orange)' : undefined }} /></span></div>
              ))}
            </div>
            <p className="dnote">Orange topics are below 50%. Cover these next.</p>
          </div>

        </div>
      </div>
    </>
  )
}

// Teacher profile: what students and parents read on the storefront. Teachers only.
export function TeacherProfilePanel({ onChange }) {
  const t = TEACHER_INFO['bright-minds-maths']
  const [f, setF] = useState({ title: t.title, years: t.years, subjects: t.subjects.join(', '), areas: t.areas })
  const [levels, setLevels] = useState(t.levels)
  const [modes, setModes] = useState(t.modes)
  const [packs, setPacks] = useState(t.packs.map(([name, length, price]) => ({ name, length, price })))
  const [lv, setLv] = useState('')
  const touch = (fn) => (...a) => { fn(...a); onChange?.() }
  const set = (k) => touch((e) => setF({ ...f, [k]: e.target.value }))
  const flip = (list, setList, x) => touch(() => setList(list.includes(x) ? list.filter((y) => y !== x) : [...list, x]))
  const editPack = (i, k, val) => touch(() => setPacks(packs.map((p, j) => (j === i ? { ...p, [k]: k === 'price' ? Number(val) || 0 : val } : p))))()
  return (
    <div className="dpanel dform">
      <h2>Teacher profile</h2>
      <p className="dsub" style={{ margin: 0 }}>Parents read this on your storefront before they book.</p>
      <label className="dfield">Your name and qualification<input value={f.title} onChange={set('title')} /></label>
      <div className="drow">
        <label className="dfield">Experience<input value={f.years} onChange={set('years')} /></label>
        <label className="dfield">Subjects<input value={f.subjects} onChange={set('subjects')} placeholder="Mathematics, Further Mathematics" /></label>
      </div>
      <div className="dfield">Levels you teach
        <div className="dchips">{levels.map((l) => <button key={l} type="button" className="is-on" onClick={flip(levels, setLevels, l)}>{l} ✕</button>)}</div>
        <div className="drow" style={{ marginTop: 8 }}>
          <input value={lv} onChange={(e) => setLv(e.target.value)} placeholder="e.g. Primary 1 to 5" />
          <button type="button" className="dbtn" onClick={() => { if (lv.trim()) { touch(() => setLevels([...levels, lv.trim()]))(); setLv('') } }}>Add level</button>
        </div>
      </div>
      <div className="dfield">How you teach
        <div className="dchips">{['Online (Google Meet)', 'At your home'].map((m) => <button key={m} type="button" className={modes.includes(m) ? 'is-on' : ''} onClick={flip(modes, setModes, m)}>{m}</button>)}</div>
      </div>
      <label className="dfield">Areas for home lessons<input value={f.areas} onChange={set('areas')} /></label>
      <div className="dfield">Lesson plans and prices
        <div className="dcol" style={{ marginTop: 6 }}>
          {packs.map((p, i) => (
            <div key={i} className="drow" style={{ gridTemplateColumns: '1.2fr 1.4fr 110px auto', alignItems: 'center' }}>
              <input aria-label="Plan name" value={p.name} onChange={(e) => editPack(i, 'name', e.target.value)} />
              <input aria-label="Length" value={p.length} onChange={(e) => editPack(i, 'length', e.target.value)} />
              <input aria-label="Price" inputMode="numeric" value={p.price} onChange={(e) => editPack(i, 'price', e.target.value)} />
              <button type="button" className="iconbtn" aria-label="Remove plan" onClick={touch(() => setPacks(packs.filter((_, j) => j !== i)))}>✕</button>
            </div>
          ))}
        </div>
        <button type="button" className="dbtn" style={{ marginTop: 8 }} onClick={touch(() => setPacks([...packs, { name: 'New plan', length: '1 hour', price: 5000 }]))}>+ Add plan</button>
        <p className="dnote" style={{ margin: '8px 0 0' }}>Every teacher offers a free first 20 minutes. It is added for you.</p>
      </div>
    </div>
  )
}
