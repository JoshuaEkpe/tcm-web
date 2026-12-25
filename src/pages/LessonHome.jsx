import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import NotFound from './NotFound'
import PayModal from '../components/PayModal'
import { getLesson, updateLesson } from '../data/lessonStore'
import { formatPrice } from '../utils/formatPrice'
import { usePageTitle } from '../hooks/usePageTitle'
import './LessonHome.css'

const SINGLE_PRICE = 6000
const now = () => new Date().toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' })

// The customer's own page for one lesson booking: status, payment, and a chat with the teacher.
export default function LessonHome() {
  const { ref } = useParams()
  const [lesson, setLesson] = useState(() => getLesson(ref))
  const [text, setText] = useState('')
  const [paying, setPaying] = useState(false)
  const endRef = useRef(null)
  usePageTitle(lesson ? `Lesson ${lesson.ref}` : 'Lesson')

  const save = (patch) => setLesson(updateLesson(ref, patch))

  // DEMO ONLY: the teacher "replies" a few seconds after you book. With the backend this is a real message and a real confirmation.
  useEffect(() => {
    if (!lesson || lesson.messages.length > 0) return undefined
    const t = setTimeout(() => {
      const who = lesson.student.name || 'your student'
      updateLesson(ref, (l) => ({
        status: 'confirmed',
        messages: [...l.messages, { me: false, text: `Hello ${lesson.contact.name.split(' ')[0] || ''}! Thank you for booking. I can do ${lesson.days[0] || 'Wednesday'} at ${lesson.time} for ${who}. I will send the ${lesson.mode === 'Online' ? 'Google Meet link' : 'arrival time'} the evening before.`, time: now() }],
      }))
      setLesson(getLesson(ref))
    }, 3500)
    return () => clearTimeout(t)
  }, [ref]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { endRef.current?.scrollIntoView({ block: 'nearest' }) }, [lesson?.messages.length])

  if (!lesson) return <NotFound />

  const confirmed = lesson.status === 'confirmed'
  const steps = [
    { t: 'Request sent', s: 'Done', done: true },
    { t: 'Teacher confirms', s: confirmed ? 'Confirmed' : 'Usually within an hour', done: confirmed },
    { t: 'Lesson', s: confirmed ? `${lesson.days[0] || 'Wed'} · ${lesson.time}` : 'After confirmation', done: false },
    { t: 'Payment released', s: 'After your lesson', done: false },
  ]

  const send = (msg) => {
    const m = (msg ?? text).trim()
    if (!m) return
    save({ messages: [...lesson.messages, { me: true, text: m, time: now() }] })
    setText('')
  }

  const payNow = () => { setPaying(false); save({ paid: true, amount: SINGLE_PRICE, plan: 'Single lesson', planText: '1 hour' }) }

  return (
    <main className="page lh">
      <Link to="/account" className="co__back">← My bookings</Link>
      <p className="eyebrow">Lesson {lesson.ref}</p>
      <div className="lh__title">
        <h1>{lesson.title}</h1>
        <span className={`opill ${confirmed ? 'opill--green' : 'opill--amber'}`}>{confirmed ? 'Confirmed' : 'Awaiting teacher'}</span>
      </div>

      <ol className="lh__steps">
        {steps.map((s) => <li key={s.t} className={s.done ? 'is-done' : ''}><i /><b>{s.t}</b><small>{s.s}</small></li>)}
      </ol>

      <div className="lh__grid">
        <section className="lh__chat">
          <div className="lh__chat-top">
            <img src={`/photos/${lesson.photo}.jpg`} alt="" />
            <span><b>Mrs Adaeze Nwosu</b><small>{lesson.business} · verified teacher</small></span>
            <a href="https://wa.me/2349026125502" target="_blank" rel="noreferrer" className="btn btn--dark">WhatsApp</a>
          </div>
          <div className="lh__thread">
            <p className="lh__sys">Your request was sent to {lesson.business}.{lesson.paid ? ' Payment received and held safely.' : ''}</p>
            {lesson.messages.map((m, i) => <p key={i} className={m.me ? 'me' : ''}>{m.text}<small>{m.time}</small></p>)}
            {!confirmed && lesson.messages.length === 0 && <p className="lh__sys">Waiting for the teacher to reply…</p>}
            <span ref={endRef} />
          </div>
          <div className="lh__quick">
            <button type="button" onClick={() => send('Can we do a different time?')}>Ask for a different time</button>
            <button type="button" onClick={() => send('Please send a list of what to prepare.')}>What should we prepare?</button>
          </div>
          <form className="lh__send" onSubmit={(e) => { e.preventDefault(); send() }}>
            <input aria-label="Message the teacher" value={text} onChange={(e) => setText(e.target.value)} placeholder="Message the teacher…" />
            <button type="submit" className="btn btn--orange">Send</button>
          </form>
        </section>

        <aside className="lh__side">
          <section className="co-card">
            <h2>Payment</h2>
            {lesson.paid ? (
              <>
                <p className="lh__paid">Paid {formatPrice(lesson.amount)}</p>
                <small>{lesson.plan} · held safely by The Contour Marketing. It is released to the teacher after your lesson, and you can raise a problem before then.</small>
              </>
            ) : (
              <>
                <p className="lh__paid lh__paid--no">Free trial · nothing to pay yet</p>
                <small>Like the lesson? Pay for a single lesson now to lock in your slot. Money is held until the lesson is taught.</small>
                <button type="button" className="btn btn--orange" onClick={() => setPaying(true)}>Pay {formatPrice(SINGLE_PRICE)} for a lesson</button>
              </>
            )}
          </section>

          <section className="co-card">
            <h2>Lesson details</h2>
            <dl className="lh__facts">
              <div><dt>Student</dt><dd>{lesson.student.name} · {lesson.student.level}</dd></div>
              {lesson.student.school && <div><dt>School</dt><dd>{lesson.student.school}</dd></div>}
              <div><dt>Plan</dt><dd>{lesson.plan}</dd></div>
              <div><dt>How</dt><dd>{lesson.mode}</dd></div>
              <div><dt>Preferred</dt><dd>{lesson.days.join(', ') || 'Any day'} · {lesson.time}</dd></div>
              {lesson.goal && <div><dt>Goal</dt><dd>{lesson.goal}</dd></div>}
            </dl>
            <Link to={`/business/bright-minds-maths`} className="lh__link">View the teacher's storefront →</Link>
          </section>
          <p className="sb-note">Free to reschedule up to 12 hours before a lesson. Questions? Message the teacher here.</p>
        </aside>
      </div>

      {paying && <PayModal amount={SINGLE_PRICE} title={`Single lesson · ${lesson.title}`} onClose={() => setPaying(false)} onFail={() => setPaying(false)} onSuccess={payNow} />}
    </main>
  )
}
