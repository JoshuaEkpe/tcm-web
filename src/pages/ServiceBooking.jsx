import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import NotFound from './NotFound'
import { VerifiedIcon, StarIcon, CheckIcon, ArrowRightIcon, CheckCircleIcon, ChatIcon } from '../components/Icons'
import { getListing } from '../api/listings'
import { BOOKING_OPTIONS, TIME_SLOTS, SERVICE_INCLUDES } from '../data/pages'
import { LISTING_DETAILS } from '../data/details'
import { formatPrice } from '../utils/formatPrice'
import { usePageTitle } from '../hooks/usePageTitle'
import './ServiceBooking.css'

// The next seven days, starting tomorrow.
function nextDays() {
  const days = []
  for (let i = 1; i <= 7; i++) {
    const d = new Date()
    d.setDate(d.getDate() + i)
    days.push(d)
  }
  return days
}

const weekday = (d) => d.toLocaleDateString('en-GB', { weekday: 'short' })
const longDate = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })

export default function ServiceBooking() {
  const { slug } = useParams()
  const listing = getListing(slug)
  usePageTitle(listing ? `Book ${listing.title}` : 'Book')

  const days = nextDays()
  const [choice, setChoice] = useState(0)
  const [dayIndex, setDayIndex] = useState(1)
  const [time, setTime] = useState('12:00 PM')
  const [done, setDone] = useState(false)

  if (!listing) return <NotFound />

  const options = BOOKING_OPTIONS[listing.slug] || [{ title: listing.title, text: 'As described on the listing', price: listing.price }]
  const picked = options[choice]
  const about = (LISTING_DETAILS[listing.slug] || {}).description || ''
  const events = listing.category === 'Events & Entertainment'
  const deposit = Math.round(picked.price * 0.3)

  if (done) {
    return (
      <main className="sb-done page">
        <div className="sb-done__card">
          <span><CheckCircleIcon size={40} /></span>
          <p>Booking requested</p>
          <h1>{picked.title} on {longDate(days[dayIndex])}, {time}</h1>
          <small>{listing.business} will confirm your slot on WhatsApp. Real bookings arrive with the backend.</small>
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
          <nav aria-label="Breadcrumb"><Link to="/services">Services</Link> / <Link to={`/category/${listing.category.toLowerCase().replace(/ & /g, '-and-').replace(/\s+/g, '-')}`}>{listing.category}</Link> / <span>{listing.title}</span></nav>
          <p className="sb-hero__eyebrow">Service · {listing.category}</p>
          <h1>{listing.title}</h1>
          <p className="sb-hero__pills">
            <Link to={`/listing/${listing.slug}`}>{listing.business} <VerifiedIcon size={14} /></Link>
            <span><StarIcon size={13} /> {listing.rating.toFixed(1)} · {(LISTING_DETAILS[listing.slug] || {}).reviewCount || 10} reviews</span>
            <span>{listing.area}, Abuja</span>
          </p>
        </div>
      </section>

      <form className="page sb" onSubmit={(e) => { e.preventDefault(); setDone(true) }}>
        <div className="sb__main">
          <section className="sb-card">
            <p className="eyebrow">Step 1</p>
            <h2>Choose an option</h2>
            <div className="sb-options" role="radiogroup">
              {options.map((o, i) => (
                <button type="button" key={o.title} role="radio" aria-checked={choice === i} className={choice === i ? 'is-on' : ''} onClick={() => setChoice(i)}>
                  <i />
                  <span><b>{o.title}</b><small>{o.text}</small></span>
                  <strong>{formatPrice(o.price)}</strong>
                </button>
              ))}
            </div>
          </section>

          <section className="sb-card">
            <p className="eyebrow">Step 2</p>
            <h2>Pick a day and time</h2>
            <div className="sb-days">
              {days.map((d, i) => (
                <button type="button" key={i} className={dayIndex === i ? 'is-on' : ''} onClick={() => setDayIndex(i)}>
                  <span>{weekday(d)}</span><b>{d.getDate()}</b>
                </button>
              ))}
            </div>
            <div className="sb-times">
              {TIME_SLOTS.map(([t, booked]) => (
                <button type="button" key={t} disabled={booked} className={time === t ? 'is-on' : ''} onClick={() => setTime(t)}>{t}</button>
              ))}
            </div>
            <p className="sb-note">Struck-through times are already booked. {listing.business} confirms your slot on WhatsApp.</p>
          </section>

          <section className="sb-card">
            <h2>About this service</h2>
            <p className="sb-about">{about}</p>
            <ul className="sb-includes">
              {SERVICE_INCLUDES.map((t) => <li key={t}><span><CheckIcon size={12} /></span> {t}</li>)}
            </ul>
          </section>
        </div>

        <aside className="sb-summary">
          <p className="eyebrow">Your booking</p>
          <div className="sb-summary__item">
            <img src={`/photos/${listing.photo}.jpg`} alt="" />
            <div><b>{picked.title}</b><span>{listing.business} · {listing.area}</span></div>
          </div>
          <dl>
            <div><dt>Date</dt><dd>{longDate(days[dayIndex])}</dd></div>
            <div><dt>Time</dt><dd>{time}</dd></div>
            {events
              ? <div><dt>Deposit now</dt><dd>{formatPrice(deposit)} (30%)</dd></div>
              : <div><dt>Pay</dt><dd>At the studio</dd></div>}
            {events && <div><dt>Balance</dt><dd>{formatPrice(picked.price - deposit)} before the event</dd></div>}
          </dl>
          <label>Full name<input placeholder="e.g. Kene Okafor" required /></label>
          <label>WhatsApp number<input type="tel" placeholder="080 0000 0000" required /></label>
          <label>Note for the studio <small>(optional)</small><textarea rows={3} placeholder="Anything they should know?" /></label>
          <div className="sb-total"><span>Total</span><b>{formatPrice(picked.price)}</b></div>
          {events && <p className="sb-note" style={{ margin: 0 }}>A 30% deposit holds your date. It is paid when the vendor accepts, and held safely until the event.</p>}
          <button type="submit" className="btn btn--orange">Request booking <ArrowRightIcon size={16} /></button>
          <a className="btn btn--dark" href="https://wa.me/2349026125502" target="_blank" rel="noreferrer"><ChatIcon size={16} /> Ask on WhatsApp first</a>
          <p className="sb-note">Free to cancel up to 12 hours before your slot.</p>
        </aside>
      </form>
    </>
  )
}
