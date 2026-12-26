import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
import { formatPrice } from '../utils/formatPrice'
import { Toggle } from '../components/Dash'
import ListingCard from '../components/ListingCard'
import { getListing } from '../api/listings'
import { listLessons } from '../data/lessonStore'
import { listDeliveries } from '../data/deliveryStore'
import { CalendarIcon, ChatIcon, TagIcon, StarIcon } from '../components/Icons'
import './Buyer.css'

/* ---------- Request a quote ---------- */
const CATS = ['Home Services & Repairs', 'Electronics & Gadgets', 'Events & Entertainment', 'Food & Restaurants', 'Beauty & Salons', 'Fashion & Clothing']
function suggest(text) {
  const t = text.toLowerCase()
  if (/(sink|tap|plumb|leak|ac |electric|generator)/.test(t)) return CATS[0]
  if (/(phone|laptop|earbud|headphone|screen)/.test(t)) return CATS[1]
  if (/(wedding|party|dj|decor|event)/.test(t)) return CATS[2]
  if (/(cater|jollof|food|cake)/.test(t)) return CATS[3]
  if (/(hair|makeup|braid|barber)/.test(t)) return CATS[4]
  if (/(tailor|dress|ankara)/.test(t)) return CATS[5]
  return ''
}

export function PostRequest() {
  usePageTitle('Request a quote')
  const navigate = useNavigate()
  const [text, setText] = useState('Fix a leaking kitchen sink and replace the tap. Water is dripping under the cabinet.')
  const [cat, setCat] = useState(CATS[0])
  const [touched, setTouched] = useState(false)
  const [area, setArea] = useState('Wuse 2')
  const [when, setWhen] = useState('Today')
  const [budget, setBudget] = useState('₦10k – ₦20k')
  const auto = suggest(text)
  const shown = touched ? cat : auto || cat
  const valid = text.trim().length >= 15

  return (
    <>
      <section className="rq-hero">
        <div className="page">
          <p className="eyebrow rq-hero__eyebrow">Request a quote</p>
          <h1>Tell Abuja what you need. Verified businesses come to you.</h1>
          <p>Post once, get up to 5 quotes from verified vendors near you, usually within the hour. Free, and your number stays private until you choose a quote.</p>
        </div>
      </section>
      <div className="page rq">
        <form className="rq__form" onSubmit={(e) => { e.preventDefault(); if (valid) navigate('/request/quotes') }}>
          <label className="rq-field"><b>What do you need?</b>
            <textarea rows={3} maxLength={300} value={text} onChange={(e) => setText(e.target.value)} />
            <span className="rq-field__row"><small>Be specific: size, quantity, brand, problem.</small><small>{text.length} / 300</small></span>
          </label>
          <div className="rq-two">
            <label className="rq-field"><b>Category</b>
              <select value={shown} onChange={(e) => { setTouched(true); setCat(e.target.value) }}>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
              {!touched && auto && <small className="rq-ok">✓ Suggested from your description</small>}
            </label>
            <label className="rq-field"><b>Your area</b>
              <select value={area} onChange={(e) => setArea(e.target.value)}>{['Wuse 2', 'Garki', 'Maitama', 'Gwarinpa', 'Jabi', 'Kubwa'].map((c) => <option key={c}>{c}</option>)}</select>
            </label>
          </div>
          <div className="rq-field"><b>When?</b><div className="rq-chips">{['Today', 'Tomorrow', 'This week', 'Flexible'].map((c) => <button type="button" key={c} className={when === c ? 'is-on' : ''} onClick={() => setWhen(c)}>{c}</button>)}</div></div>
          <div className="rq-field"><b>Budget <em>(optional)</em></b><div className="rq-chips">{['Under ₦10k', '₦10k – ₦20k', '₦20k – ₦50k', 'Not sure'].map((c) => <button type="button" key={c} className={budget === c ? 'is-on' : ''} onClick={() => setBudget(c)}>{c}</button>)}</div></div>
          <div className="rq-field"><b>Photos <em>(optional)</em></b><button type="button" className="rq-add">+ Add</button></div>
          <p className="rq-note">Phone numbers, links and prices from other sites are removed from requests. Vendors reply here, so your details stay private.</p>
          <button type="submit" className="btn btn--orange rq-submit" disabled={!valid}>Post request · free</button>
          <p className="rq-fine">You have 1 of 3 open requests. Requests close automatically after 48 hours.</p>
        </form>
        <aside className="rq__side">
          <div className="rq-who"><p className="rq-who__eyebrow">Who will see this</p><b>9 vendors</b><span>Verified {shown} businesses that serve {area}.</span><div className="rq-faces"><i /><i /><i /><i /><i /></div></div>
          <div className="rq-how"><h3>How it works</h3>
            <ol><li><i>1</i>Matched vendors get your request on WhatsApp.</li><li><i>2</i>Up to 5 send a price and time. You compare ratings side by side.</li><li><i>3</i>Accept one and it becomes a booking. Only that vendor gets your number.</li></ol>
          </div>
        </aside>
      </div>
    </>
  )
}

/* ---------- Quotes ---------- */
const QUOTES = [
  { id: 1, name: 'FixRight Home Repairs', rating: 4.7, jobs: 41, reply: '20 min', tag: 'Best match', msg: 'Sounds like a worn washer and a cracked trap. I’ll bring a new mixer tap; parts are included in the price.', chips: ['Parts included', '30-day guarantee'], price: 15000, when: 'Today, 4:30 PM', photo: 'store', mins: 20 },
  { id: 2, name: 'Kubwa Quick Fix', rating: 4.5, jobs: 18, reply: '45 min', tag: 'Lowest price', msg: 'Labour is ₦12,000. Tap is extra depending on the one you choose, from about ₦6,500.', chips: ['Labour only'], price: 12000, when: 'Today, 6:00 PM', photo: 'chair', mins: 45 },
  { id: 3, name: 'PipeMasters Abuja', rating: 4.9, jobs: 73, reply: '1 hr', tag: '', msg: 'We can come first thing tomorrow. Includes a full under-sink check and a branded tap.', chips: ['Parts included', '90-day guarantee'], price: 18500, when: 'Tomorrow, 9:00 AM', photo: 'eventhall', mins: 60 },
]

export function RequestQuotes() {
  usePageTitle('Your quotes')
  const [sort, setSort] = useState('Best match')
  const [booked, setBooked] = useState(null)
  const [closed, setClosed] = useState(false)
  const list = [...QUOTES].sort((a, b) => (sort === 'Lowest price' ? a.price - b.price : sort === 'Fastest' ? a.mins - b.mins : a.id - b.id))

  return (
    <div className="page rqq">
      <Link to="/account" className="rqq__back">← My account</Link>
      <section className="rqq__head">
        <div>
          <p><span className="rqq__open">{closed ? 'Closed' : 'Open'}</span> RQ-1184 · Home Services &amp; Repairs · Wuse 2 · Today</p>
          <h1>Fix a leaking kitchen sink and replace the tap</h1>
          <small>Budget ₦10k – ₦20k · posted 38 minutes ago</small>
        </div>
        <div className="rqq__prog"><small>3 of 5 quotes</small><span><i /><i /><i /><u /><u /></span><small>{closed ? 'Closed' : 'Closes in 47h'}</small><button type="button" onClick={() => setClosed(true)} disabled={closed}>Close request early</button></div>
      </section>
      <div className="rqq__bar"><h2>Quotes</h2><div className="rq-chips rq-chips--tabs">{['Best match', 'Lowest price', 'Fastest'].map((c) => <button key={c} type="button" className={sort === c ? 'is-on' : ''} onClick={() => setSort(c)}>{c}</button>)}</div></div>
      <div className="rqq__list">
        {list.map((q) => (
          <article key={q.id} className="qcard">
            <img src={`/photos/${q.photo}.jpg`} alt="" />
            <div className="qcard__body">
              <p><b>{q.name}</b> <span className="qcard__v">●</span> {q.tag && <em className={q.tag === 'Lowest price' ? 'is-blue' : ''}>{q.tag}</em>}</p>
              <small>★ {q.rating} · {q.jobs} jobs · replies in {q.reply}</small>
              <blockquote>“{q.msg}”</blockquote>
              <div>{q.chips.map((c) => <span key={c}>✓ {c}</span>)}</div>
            </div>
            <div className="qcard__side">
              <b>{formatPrice(q.price)}</b><small>{q.when}</small>
              <button type="button" className="btn btn--orange" disabled={closed || booked !== null} onClick={() => setBooked(q.id)}>{booked === q.id ? 'Booked ✓' : 'Accept & book'}</button>
              <a href="https://wa.me/2349026125502">Ask a question</a><button type="button" className="qcard__report">Report quote</button>
            </div>
          </article>
        ))}
      </div>
      {booked && <p className="rq-ok rqq__done">Booking sent to {QUOTES.find((q) => q.id === booked).name}. They now have your number and will confirm on WhatsApp. <Link to="/booking/confirmed/nova-x5-5g-smartphone">View booking</Link></p>}
      <p className="rq-fine">Vendors can't see your phone number or each other's prices. You don't have to accept any quote.</p>
    </div>
  )
}

/* ---------- Account shell ---------- */
function AccountNav() {
  const items = [['/account', 'My bookings', 4], ['/saved', 'Saved', 3], ['/account/reviews', 'My reviews', 0], ['/request/quotes', 'My requests', '3 quotes'], ['/account/notifications', 'Notifications'], ['/account/settings', 'Account settings']]
  return (
    <aside className="acc__side">
      <div className="acc__me"><i>K</i><b>Kene Okafor</b><small>kene.okafor@mail.com · Wuse 2</small></div>
      <nav>{items.map(([to, l, n]) => <NavLink key={l} to={to} end className={({ isActive }) => (isActive ? 'is-on' : '')}>{l}{n !== undefined && n !== '' && <em className={typeof n === 'string' ? 'is-warm' : ''}>{n || ''}</em>}</NavLink>)}</nav>
      <div className="acc__promo"><b>Own a business?</b><p>List it free and start receiving bookings from buyers across Abuja.</p><Link to="/vendor/apply">Get listed →</Link></div>
    </aside>
  )
}

const MY_BOOKINGS = [
  { ref: 'TCM-24817', title: 'Nova X5 5G Smartphone', sub: 'Orbit Gadgets · Pickup Fri, 11 Dec', photo: 'phone', amt: 329000, st: 'Awaiting vendor', tone: 'amber', act: 'Message vendor', to: '/orders/TCM-24817/confirm', ghost: true },
  { ref: 'TCM-24790', title: 'Protective Styling Appointment', sub: 'Naya Beauty Studio · Thu, 10 Dec · 12:00 PM', photo: 'salon', amt: 32000, st: 'Confirmed', tone: 'green', act: 'Manage booking', to: '/bookings/TCM-24790', ghost: true },
  { ref: 'TCM-23544', title: 'Deep Home Refresh', sub: 'Luma Events & Home · Completed 28 Nov', photo: 'chair', amt: 65000, st: 'Completed', tone: 'gray', act: 'Write a review', to: '/review/deep-home-refresh' },
  { ref: 'TCM-22910', title: 'Personal Styling Session', sub: 'Aurelia House · Completed 14 Nov', photo: 'bag', amt: 25000, st: 'Completed', tone: 'gray', act: 'Write a review', to: '/review/signature-event-styling' },
]

export function BuyerAccount() {
  usePageTitle('My bookings')
  // Lessons the customer booked on this device (demo storage) come first.
  const deliveries = listDeliveries().map((d) => ({
    ref: d.ref, title: `${d.vehicle} delivery`, sub: `${d.business} · ${d.from} to ${d.to} · ${d.km} km`, photo: d.photo, amt: d.price,
    st: d.stage >= 4 ? 'Delivered' : 'On its way', tone: d.stage >= 4 ? 'green' : 'blue', act: 'Track delivery', to: `/account/deliveries/${d.ref}`, ghost: true,
  }))
  const lessons = listLessons().map((l) => ({
    ref: l.ref, title: l.title, sub: `${l.business} · ${l.student.name} · ${l.days[0] || 'Wed'} ${l.time}`, photo: l.photo, amt: l.amount || 0,
    st: l.status === 'confirmed' ? 'Confirmed' : 'Awaiting teacher', tone: l.status === 'confirmed' ? 'green' : 'amber', act: 'Open lesson & chat', to: `/account/lessons/${l.ref}`, ghost: true,
  }))
  return (
    <div className="page acc">
      <AccountNav />
      <section>
        <p className="eyebrow">My account</p>
        <h1>My bookings</h1>
        <div className="acc__list">
          {[...deliveries, ...lessons, ...MY_BOOKINGS].map((b) => (
            <article key={b.ref} className="abk">
              <img src={`/photos/${b.photo}.jpg`} alt="" />
              <div><p><em className={`abk__tag abk__tag--${b.tone}`}>{b.st}</em> <small>{b.ref}</small></p><b>{b.title}</b><small>{b.sub}</small></div>
              <div className="abk__r"><b>{b.amt ? formatPrice(b.amt) : 'Free trial'}</b>{b.ghost ? <Link to={b.to} className="abk__link">{b.act}</Link> : <Link to={b.to} className="btn btn--orange">{b.act}</Link>}</div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export function AccountSettings() {
  usePageTitle('Settings')
  const [saved, setSaved] = useState(false)
  const [n, setN] = useState({ wa: true, offers: false, reviews: true })
  const [google, setGoogle] = useState(true)
  return (
    <div className="page acc acc--set">
      <aside className="acc__side acc__side--set">
        <nav><a className="is-on" href="#profile">Profile</a><a href="#password">Password &amp; sign-in</a><a href="#notify">Notifications</a><a href="#delete">Delete account</a><hr /><Link to="/account">← Back to my account</Link></nav>
      </aside>
      <section className="acc__stack">
        <p className="eyebrow">My account</p>
        <h1>Settings</h1>
        <form id="profile" className="acc__card" onSubmit={(e) => { e.preventDefault(); setSaved(true) }} onChange={() => setSaved(false)}>
          <div className="acc__prof"><i>K</i><div><h2>Profile</h2><button type="button" className="acc__ghost">Upload photo</button></div></div>
          <div className="rq-two"><label className="rq-field"><b>Full name</b><input defaultValue="Kene Okafor" /></label><label className="rq-field"><b>Area in Abuja</b><select defaultValue="Wuse 2"><option>Wuse 2</option><option>Garki</option><option>Maitama</option></select></label></div>
          <div className="rq-two"><label className="rq-field"><b>Email</b><input defaultValue="kene.okafor@mail.com" /></label><label className="rq-field"><b>Phone (WhatsApp) <em className="rq-ok">✓ verified</em></b><input defaultValue="0816 000 2290" /></label></div>
          <button type="submit" className="btn btn--orange acc__save">{saved ? 'Saved ✓' : 'Save profile'}</button>
        </form>
        <div id="password" className="acc__card"><h2>Password &amp; sign-in</h2>
          <div className="acc__row"><span><b>Password</b><small>Last changed 3 months ago</small></span><Link to="/reset-password" className="acc__ghost">Change password</Link></div>
          <div className="acc__row"><span><b>Google sign-in</b><small>{google ? 'Connected as kene.okafor@mail.com' : 'Not connected'}</small></span><button type="button" className="acc__ghost" onClick={() => setGoogle(!google)}>{google ? 'Disconnect' : 'Connect'}</button></div>
        </div>
        <div id="notify" className="acc__card"><h2>Notifications</h2>
          {[['wa', 'Booking updates on WhatsApp', 'Confirmations, changes and reminders'], ['offers', 'Offers from saved items', 'When a saved listing drops in price'], ['reviews', 'Review reminders', 'A nudge after a completed booking']].map(([k, t, s]) => <div key={k} className="acc__row"><span><b>{t}</b><small>{s}</small></span><Toggle on={n[k]} onChange={(v) => setN({ ...n, [k]: v })} label={t} /></div>)}
        </div>
        <div id="delete" className="acc__card"><h2>Delete account</h2><p className="acc__muted">Deleting removes your profile, saved items and reviews. Open bookings must be completed or cancelled first.</p><button type="button" className="acc__danger">Delete my account</button></div>
      </section>
    </div>
  )
}

const NOTES = [
  ['cal', 'Naya Beauty Studio confirmed your booking', 'Protective Styling · Thu, 10 Dec at 12:00 PM', '12 min ago', true],
  ['chat', 'Orbit Gadgets replied to your enquiry', '“Yes, it works with iPhone. We have 3 in stock.”', '1 hour ago', true],
  ['cal', 'Booking request sent', 'Nova X5 5G Smartphone · pickup Fri, 11 Dec', 'Today, 7:02 AM', false],
  ['tag', 'A saved item is on offer', 'Pulse Pro Wireless Headphones dropped to ₦89,000', 'Yesterday', false],
  ['star', 'How was your Deep Home Refresh?', 'Leave a review for Luma Events & Home', '29 Nov', false],
  ['chat', 'Aurelia House sent you a message', '“Thanks for coming in! Here are the looks we picked.”', '15 Nov', false],
]
const NI = { cal: CalendarIcon, chat: ChatIcon, tag: TagIcon, star: StarIcon }

export function Notifications() {
  usePageTitle('Notifications')
  const [tab, setTab] = useState('All')
  const [read, setRead] = useState(false)
  const list = NOTES.filter((n) => tab === 'All' || (tab === 'Bookings' && n[0] === 'cal') || (tab === 'Messages' && n[0] === 'chat') || (tab === 'Offers' && n[0] === 'tag'))
  return (
    <div className="page nt">
      <div className="nt__head"><div><p className="eyebrow">Inbox</p><h1>Notifications</h1></div><button type="button" className="acc__ghost" onClick={() => setRead(true)}>Mark all as read</button></div>
      <div className="rq-chips rq-chips--tabs">{['All', 'Bookings', 'Messages', 'Offers'].map((c) => <button key={c} type="button" className={tab === c ? 'is-on' : ''} onClick={() => setTab(c)}>{c}</button>)}</div>
      <div className="nt__list">
        {list.map((n) => { const I = NI[n[0]]; return (
          <div key={n[1]} className={`nt__row${n[4] && !read ? ' is-new' : ''}`}><span className={`nt__ic nt__ic--${n[0]}`}><I size={16} /></span><div><b>{n[1]}</b><small>{n[2]}</small><time>{n[3]}</time></div>{n[4] && !read && <u />}</div>
        ) })}
        {list.length === 0 && <p className="acc__muted" style={{ padding: 24 }}>Nothing here yet.</p>}
      </div>
      <p className="rq-fine">Choose what you hear about in <Link to="/account/settings">notification settings</Link>.</p>
    </div>
  )
}

/* ---------- WhatsApp message templates (internal reference) ---------- */
const MSGS = [
  ['Payment link', 'BUYER', ['Hi Musa, Orbit Gadgets sent you a payment request.', 'Nova X5 5G Smartphone + delivery to Lugbe', '₦332,500 · protected payment', 'Ref TCM-24851 · link expires in 24h'], '10:47 AM', ['Pay securely'], 'When a vendor taps “Send payment link”.'],
  ['Payment receipt', 'BUYER', ['Payment received ✓', '₦329,000 for Nova X5 5G Smartphone', 'Ref TCM-24817 · Pickup Fri, 11 Dec, Garki Area 11', 'Your money is held safely until you confirm you got the phone.'], '7:04 AM', ['View order', 'Chat with vendor'], 'Right after a successful payment.'],
  ['New paid order', 'VENDOR', ['New paid order', 'Kene O. paid ₦329,000 for Nova X5 5G Smartphone', 'Ref TCM-24817 · Pickup Fri, 11 Dec', 'Please confirm the order within 2 hours.'], '7:04 AM', ['Confirm order', 'Message buyer'], 'Instant, outside quiet hours. Paid orders skip the daily alert limit.'],
  ['Confirm receipt', 'BUYER', ['Did you get your Nova X5 5G Smartphone from Orbit Gadgets?', 'Confirm to release payment, or report a problem. If we hear nothing in 48 hours, payment is released automatically.'], '4:20 PM', ['Yes, I got it', 'Report a problem'], 'When the vendor marks the order collected or delivered.'],
  ['Payout sent', 'VENDOR', ['Payout sent', '₦294,100 for order TCM-24817', 'To GTBank ••••4471', 'Arrives by Mon, 14 Dec', 'Buyer confirmed receipt. Nice work.'], '9:00 AM', ['View earnings'], 'Next working day after the buyer confirms receipt.'],
  ['Refund issued', 'BUYER', ['Refund on its way', '₦89,000 for Pulse Pro Wireless Headphones', 'Ref TCM-24811 · back to your card in 3–5 working days.', 'Sorry this order didn’t work out.'], '2:15 PM', ['View case'], 'When an admin approves a refund or the vendor cancels a paid order.'],
  ['Problem reported', 'VENDOR', ['A buyer reported a problem', 'Order TCM-24811 · Pulse Pro Wireless Headphones', 'Reason: item not as described', 'Payout is paused. Please respond within 48 hours.'], '11:32 AM', ['Respond now'], 'When a buyer opens a dispute.'],
  ['SMS backup', 'BUYER', ['TCMarket: Payment of N329,000 received for order TCM-24817. Held safely until you confirm receipt. View: tcm.ng/o/24817'], '7:06 AM', [], 'Sent only if WhatsApp isn’t delivered in 2 minutes. Plain text, under 160 characters.'],
]

export function WhatsAppMessages() {
  usePageTitle('WhatsApp messages')
  return (
    <div className="page wam">
      <p className="eyebrow">Messaging</p>
      <h1>Payment messages on WhatsApp, with SMS backup</h1>
      <p className="wam__lead">Sent from The Contour Marketing business account. Each message carries the order reference and a button back to the site. If WhatsApp isn't delivered within 2 minutes, the SMS version goes out.</p>
      <div className="wam__grid">
        {MSGS.map(([t, who, lines, time, btns, when]) => (
          <figure key={t}>
            <figcaption><b>{t}</b><span className={who === 'VENDOR' ? 'is-v' : ''}>{who}</span></figcaption>
            <div className="wam__phone">
              <div className="wam__bubble"><b>{t === 'SMS backup' ? 'SMS · TCMarket' : 'The Contour Marketing'}</b>{lines.map((l) => <p key={l}>{l}</p>)}<small>{time}</small></div>
              {btns.map((b) => <span key={b} className="wam__btn">{b}</span>)}
            </div>
            <small>{when}</small>
          </figure>
        ))}
      </div>
    </div>
  )
}

/* ---------- Saved items ---------- */
export function Saved() {
  usePageTitle('Saved')
  const [slugs, setSlugs] = useState(['nova-x5-5g-smartphone', 'pulse-pro-wireless-headphones', 'protective-styling-appointment'])
  const items = slugs.map(getListing).filter(Boolean)
  return (
    <div className="page acc">
      <AccountNav />
      <section>
        <p className="eyebrow">My account</p>
        <h1>Saved</h1>
        {items.length === 0 ? (
          <div className="acc__card" style={{ alignItems: 'flex-start' }}>
            <h2>Nothing saved yet</h2>
            <p className="acc__muted">Tap the heart on any listing to keep it here for later.</p>
            <Link to="/search" className="btn btn--orange">Browse the marketplace</Link>
          </div>
        ) : (
          <div className="sv__grid">
            {items.map((l) => (
              <div key={l.slug} className="sv__item">
                <ListingCard listing={l} />
                <button type="button" className="acc__ghost" onClick={() => setSlugs(slugs.filter((x) => x !== l.slug))}>Remove</button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

/* ---------- My reviews ---------- */
export function MyReviews() {
  usePageTitle('My reviews')
  const waiting = MY_BOOKINGS.filter((b) => b.st === 'Completed')
  return (
    <div className="page acc">
      <AccountNav />
      <section>
        <p className="eyebrow">My account</p>
        <h1>My reviews</h1>
        <div className="acc__card" style={{ marginBottom: 20 }}>
          <h2>You haven't written a review yet</h2>
          <p className="acc__muted">Reviews come from real bookings, which is why buyers trust them. Share how these went:</p>
        </div>
        <div className="acc__list">
          {waiting.map((b) => (
            <article key={b.ref} className="abk">
              <img src={`/photos/${b.photo}.jpg`} alt="" />
              <div><b>{b.title}</b><small>{b.sub}</small></div>
              <div className="abk__r"><Link to={b.to} className="btn btn--orange">Write a review</Link></div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
