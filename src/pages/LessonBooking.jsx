import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import NotFound from './NotFound'
import { VerifiedIcon, StarIcon, ArrowRightIcon, CheckCircleIcon, ChatIcon } from '../components/Icons'
import { getListing } from '../api/listings'
import { LESSON_PACKS, TIME_SLOTS } from '../data/pages'
import { LISTING_DETAILS } from '../data/details'
import { formatPrice } from '../utils/formatPrice'
import { usePageTitle } from '../hooks/usePageTitle'
import './ServiceBooking.css'
import './LessonBooking.css'

const LEVELS = ['Primary 6', 'JSS1', 'JSS2', 'JSS3', 'SS1', 'SS2', 'SS3', 'Adult learner']
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// A customer books a lesson for themselves or for their child.
// The student details travel with the booking, so the teacher sees who they will teach.
// (Same customer account as everyone else. "Student" is a detail of the booking, not a separate account type.)
export default function LessonBooking() {
  const { slug } = useParams()
  const listing = getListing(slug)
  usePageTitle(listing ? `Book ${listing.title}` : 'Book a lesson')

  const [who, setWho] = useState('child') // child | me
  const [student, setStudent] = useState({ name: '', level: 'SS2', school: '' })
  const [pack, setPack] = useState(0)
  const [mode, setMode] = useState('Online')
  const [days, setDays] = useState(['Wed'])
  const [time, setTime] = useState('4:30 PM')
  const [goal, setGoal] = useState('')
  const [contact, setContact] = useState({ name: '', phone: '' })
  const [done, setDone] = useState(false)

  if (!listing) return <NotFound />
  const packs = LESSON_PACKS[listing.slug] || [{ title: 'Single lesson', text: '1 hour', price: listing.price }]
  const picked = packs[pack]
  const about = (LISTING_DETAILS[listing.slug] || {}).description || ''
  const flip = (d) => setDays(days.includes(d) ? days.filter((x) => x !== d) : [...days, d])
  const forWhom = who === 'me' ? 'You' : student.name || 'Your child'
  const teacherFirst = 'Mrs Nwosu'

  if (done) {
    return (
      <main className="sb-done page">
        <div className="sb-done__card lb-done">
          <span><CheckCircleIcon size={40} /></span>
          <p>Lesson request sent</p>
          <h1>{picked.title} with {listing.business}</h1>
          <small>{teacherFirst} will reply on WhatsApp within an hour to confirm the first session.</small>
          <dl className="lb-sum">
            <div><dt>Student</dt><dd>{who === 'me' ? contact.name || 'You' : student.name || '—'} · {who === 'me' ? 'Adult learner' : student.level}</dd></div>
            <div><dt>Lesson</dt><dd>{listing.title}</dd></div>
            <div><dt>How</dt><dd>{mode}</dd></div>
            <div><dt>Preferred</dt><dd>{days.join(', ') || '—'} · {time}</dd></div>
            <div><dt>Price</dt><dd>{picked.price ? formatPrice(picked.price) : 'Free trial'}</dd></div>
            {goal && <div><dt>Goal</dt><dd>{goal}</dd></div>}
          </dl>
          <ol className="lb-next">
            <li><b>The teacher confirms</b> a day and time on WhatsApp.</li>
            <li><b>Start with the free 20-minute trial</b> to see if it is a good fit.</li>
            <li><b>Get a progress note</b> after every lesson.</li>
          </ol>
          <Link to="/" className="btn btn--orange">Back to home <ArrowRightIcon size={16} /></Link>
        </div>
      </main>
    )
  }

  return (
    <>
      <section className="sb-hero">
        <img src={`/photos/${listing.photo}.jpg`} alt="" />
        <div className="sb-hero__tint" />
        <div className="page sb-hero__inner">
          <nav aria-label="Breadcrumb"><Link to="/services">Services</Link> / <Link to="/search?category=Education%20%26%20Tutoring">Education &amp; Tutoring</Link> / <span>{listing.title}</span></nav>
          <p className="sb-hero__eyebrow">Lesson · {listing.category}</p>
          <h1>{listing.title}</h1>
          <p className="sb-hero__pills">
            <Link to="/business/bright-minds-maths">{listing.business} <VerifiedIcon size={14} /></Link>
            <span><StarIcon size={13} /> {listing.rating.toFixed(1)} · 17 reviews</span>
            <span>{listing.area}, Abuja</span>
          </p>
        </div>
      </section>

      <form className="page sb" onSubmit={(e) => { e.preventDefault(); setDone(true) }}>
        <div className="sb__main">
          <section className="sb-card">
            <p className="eyebrow">Step 1</p>
            <h2>Who is the lesson for?</h2>
            <div className="lb-who" role="radiogroup">
              <button type="button" role="radio" aria-checked={who === 'child'} className={who === 'child' ? 'is-on' : ''} onClick={() => setWho('child')}><b>My child</b><small>I am the parent or guardian</small></button>
              <button type="button" role="radio" aria-checked={who === 'me'} className={who === 'me' ? 'is-on' : ''} onClick={() => setWho('me')}><b>Myself</b><small>I am the student</small></button>
            </div>
            {who === 'child' && (
              <div className="lb-fields">
                <label>Student's name<input value={student.name} onChange={(e) => setStudent({ ...student, name: e.target.value })} placeholder="e.g. Zainab" required /></label>
                <label>Class<select value={student.level} onChange={(e) => setStudent({ ...student, level: e.target.value })}>{LEVELS.slice(0, 7).map((l) => <option key={l}>{l}</option>)}</select></label>
                <label className="lb-wide">School <small>(optional)</small><input value={student.school} onChange={(e) => setStudent({ ...student, school: e.target.value })} placeholder="e.g. Government Secondary School, Gwarinpa" /></label>
              </div>
            )}
          </section>

          <section className="sb-card">
            <p className="eyebrow">Step 2</p>
            <h2>Choose a plan</h2>
            <div className="sb-options" role="radiogroup">
              {packs.map((o, i) => (
                <button type="button" key={o.title} role="radio" aria-checked={pack === i} className={pack === i ? 'is-on' : ''} onClick={() => setPack(i)}>
                  <i />
                  <span><b>{o.title}</b><small>{o.text}</small></span>
                  <strong>{o.price ? formatPrice(o.price) : 'Free'}</strong>
                </button>
              ))}
            </div>
          </section>

          <section className="sb-card">
            <p className="eyebrow">Step 3</p>
            <h2>How and when</h2>
            <div className="lb-who" role="radiogroup">
              {['Online', 'At my home'].map((m) => (
                <button type="button" key={m} role="radio" aria-checked={mode === m} className={mode === m ? 'is-on' : ''} onClick={() => setMode(m)}>
                  <b>{m}</b><small>{m === 'Online' ? 'Google Meet link sent before the lesson' : 'Gwarinpa, Kubwa, Garki and Wuse'}</small>
                </button>
              ))}
            </div>
            <p className="eyebrow" style={{ marginTop: 22 }}>Days that suit you</p>
            <div className="lb-days">
              {DAYS.map((d) => <button type="button" key={d} aria-pressed={days.includes(d)} className={days.includes(d) ? 'is-on' : ''} onClick={() => flip(d)}>{d}</button>)}
            </div>
            <div className="sb-times">
              {TIME_SLOTS.filter(([, booked]) => !booked).slice(2).map(([t]) => (
                <button type="button" key={t} className={time === t ? 'is-on' : ''} onClick={() => setTime(t)}>{t}</button>
              ))}
            </div>
            <p className="sb-note">These are your preferences. {teacherFirst} confirms the exact days on WhatsApp.</p>
          </section>

          <section className="sb-card">
            <p className="eyebrow">Step 4</p>
            <h2>What should the lessons help with?</h2>
            <label className="lb-fields lb-wide" style={{ display: 'block', marginTop: 16 }}>
              <textarea rows={4} value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="e.g. Struggles with quadratic equations. Sitting WAEC in May." />
            </label>
          </section>

          <section className="sb-card">
            <h2>About this lesson</h2>
            <p className="sb-about">{about}</p>
          </section>
        </div>

        <aside className="sb-summary">
          <p className="eyebrow">Your lesson request</p>
          <div className="sb-summary__item">
            <img src={`/photos/${listing.photo}.jpg`} alt="" />
            <div><b>{listing.title}</b><span>{listing.business} · {listing.area}</span></div>
          </div>
          <dl>
            <div><dt>Student</dt><dd>{forWhom}{who === 'child' ? ` · ${student.level}` : ''}</dd></div>
            <div><dt>Plan</dt><dd>{picked.title}</dd></div>
            <div><dt>How</dt><dd>{mode}</dd></div>
            <div><dt>Preferred</dt><dd>{days.join(', ') || 'Any day'} · {time}</dd></div>
            <div><dt>Pay</dt><dd>The teacher, after the trial</dd></div>
          </dl>
          <label>{who === 'child' ? 'Parent / guardian name' : 'Your name'}<input value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} placeholder="e.g. Kene Okafor" required /></label>
          <label>WhatsApp number<input type="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} placeholder="080 0000 0000" required /></label>
          <div className="sb-total"><span>{picked.price ? 'Total' : 'Today'}</span><b>{picked.price ? formatPrice(picked.price) : '₦0'}</b></div>
          <button type="submit" className="btn btn--orange">Request lesson <ArrowRightIcon size={16} /></button>
          <a className="btn btn--dark" href="https://wa.me/2349026125502" target="_blank" rel="noreferrer"><ChatIcon size={16} /> Ask the teacher first</a>
          <p className="sb-note">Free to reschedule up to 12 hours before a lesson.</p>
        </aside>
      </form>
    </>
  )
}
