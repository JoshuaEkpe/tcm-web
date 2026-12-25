import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Head, Stat, Tag, Toggle } from '../../components/Dash'
import { D } from '../../components/DashIcons'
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
