import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import NotFound from './NotFound'
import PayModal from '../components/PayModal'
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, ChatIcon, PhoneIcon, StarIcon, VerifiedIcon, XIcon, PlusIcon, ShieldIcon, CheckCircleIcon } from '../components/Icons'
import { getListing } from '../api/listings'
import { DEFAULT_PRODUCT, PICKUP, ORDERS, BOOKINGS, DISPUTE_REASONS, DISPUTE_FIXES } from '../data/orders'
import { formatPrice } from '../utils/formatPrice'
import { usePageTitle } from '../hooks/usePageTitle'
import './Orders.css'

const wa = (n) => `https://wa.me/234${n.replace(/^0/, '')}`

/* ---------- 1. Checkout ---------- */
export function Checkout() {
  const { slug = DEFAULT_PRODUCT } = useParams()
  const listing = getListing(slug)
  const navigate = useNavigate()
  const [handover, setHandover] = useState('pickup')
  const [payNow, setPayNow] = useState(true)
  const [phone, setPhone] = useState('0816 000 2290')
  const [sms, setSms] = useState(true)
  const [paying, setPaying] = useState(false)
  const [rxOk, setRxOk] = useState(false)
  usePageTitle('Checkout')
  if (!listing) return <NotFound />

  const submit = (e) => {
    e.preventDefault()
    if (payNow) setPaying(true) // the demo payment window opens first
    else navigate(`/booking/confirmed/${listing.slug}`)
  }

  return (
    <form className="page co" onSubmit={submit}>
      <Link to={`/listing/${listing.slug}`} className="co__back"><ArrowLeftIcon size={14} /> Back to listing</Link>
      <p className="eyebrow">Checkout</p>
      <h1>How would you like to pay?</h1>

      <div className="co__grid">
        <div className="co__main">
          <section className="co-card">
            <h2>1. Pickup or delivery</h2>
            {listing.rx && (
              <div className="rxnote" role="note"><b>Prescription medicine.</b> You collect it in store and show a valid prescription. The pharmacist checks it first. If it is refused, you get a full refund.
                <label className="rxnote__ok"><input type="checkbox" checked={rxOk} onChange={(e) => setRxOk(e.target.checked)} required /> I will bring a valid prescription</label>
              </div>
            )}
            <div className="co-two" role="radiogroup">
              <button type="button" role="radio" aria-checked={handover === 'pickup'} className={handover === 'pickup' ? 'is-on' : ''} onClick={() => setHandover('pickup')}>
                <b>Pickup in store</b><small>Garki Area 11 · Free · Fri, 11 Dec</small>
              </button>
              <button type="button" role="radio" aria-checked={handover === 'delivery'} disabled={!!listing.rx} className={handover === 'delivery' ? 'is-on' : ''} onClick={() => setHandover('delivery')}>
                <b>Delivery in Abuja</b><small>Fee agreed with the vendor</small>
              </button>
            </div>
          </section>

          <section className="co-card">
            <h2>2. Payment</h2>
            <div className="co-pay" role="radiogroup">
              <button type="button" role="radio" aria-checked={payNow} className={payNow ? 'is-on' : ''} onClick={() => setPayNow(true)}>
                <span className="co-pay__head"><b>Pay now, protected</b><em>Recommended</em></span>
                <small>Card, bank transfer or USSD via Paystack. Your money is held safely and only released to {listing.business} after you confirm you received the item.</small>
              </button>
              <button type="button" role="radio" aria-checked={!payNow} className={!payNow ? 'is-on' : ''} onClick={() => setPayNow(false)}>
                <span className="co-pay__head"><b>Pay on pickup</b></span>
                <small>Pay {listing.business} directly when you collect. Not covered by buyer protection or refunds through The Contour Marketing.</small>
              </button>
            </div>
            <p className="co-methods"><span>Visa · Mastercard · Verve</span><span>Bank transfer</span><span>USSD</span></p>
          </section>

          <section className="co-card">
            <h2>3. Updates</h2>
            <p className="co-sub">We'll send your receipt and order updates to this number.</p>
            <label className="co-field">
              <span>WhatsApp number <i>✓ verified</i></span>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" />
            </label>
            <label className="co-check">
              <input type="checkbox" checked={sms} onChange={(e) => setSms(e.target.checked)} />
              Also send an SMS if WhatsApp doesn't deliver
            </label>
          </section>
        </div>

        <aside className="co-summary">
          <p className="co-summary__eyebrow">Order summary</p>
          <div className="co-summary__item">
            <img src={`/photos/${listing.photo}.jpg`} alt="" />
            <span><b>{listing.title}</b><small>{listing.business} · Qty 1</small></span>
          </div>
          <dl>
            <div><dt>Item</dt><dd>{formatPrice(listing.price)}</dd></div>
            <div><dt>{handover === 'pickup' ? 'Pickup' : 'Delivery'}</dt><dd>{handover === 'pickup' ? 'Free' : 'Agreed with vendor'}</dd></div>
            <div><dt>Payment fee</dt><dd>₦0 (paid by vendor)</dd></div>
          </dl>
          <div className="co-total"><span>{payNow ? 'Pay today' : 'Pay at pickup'}</span><b>{formatPrice(listing.price)}</b></div>
          <button type="submit" className="btn btn--orange">
            {payNow ? <>Pay {formatPrice(listing.price)} securely</> : <>Confirm booking</>}
          </button>
          <p className="co-protect"><b>Buyer protection:</b> if the item doesn't arrive or isn't as described, report it within 48 hours of pickup for a refund.</p>
          <p className="co-fine">Payments are processed by Paystack. We never see or store your card details.</p>
          {payNow && <Link to={`/payment/failed/${listing.slug}`} className="co-demo">Preview a failed payment</Link>}
        </aside>
      </div>
      {paying && (
        <PayModal
          amount={listing.price}
          title={listing.title}
          onSuccess={() => navigate(`/payment/success/${listing.slug}`)}
          onFail={() => navigate(`/payment/failed/${listing.slug}`)}
          onClose={() => setPaying(false)}
        />
      )}
    </form>
  )
}

/* ---------- 2. Payment result ---------- */
export function PaymentResult({ ok }) {
  const { slug = DEFAULT_PRODUCT } = useParams()
  const listing = getListing(slug)
  usePageTitle(ok ? 'Payment successful' : 'Payment failed')
  if (!listing) return <NotFound />

  if (ok) {
    return (
      <main className="page res">
        <div className="res__card">
          <span className="res__icon res__icon--ok"><CheckIcon size={26} /></span>
          <p className="eyebrow">Payment successful</p>
          <h1>{formatPrice(listing.price)} paid and held safely</h1>
          <p className="res__lead">{listing.business} has been told on WhatsApp. Your money is released to them only after you confirm you received the item.</p>
          <dl className="res__table">
            <div><dt>Order</dt><dd>{listing.title} · Qty 1</dd></div>
            <div><dt>Reference</dt><dd>TCM-24817</dd></div>
            <div><dt>Paid with</dt><dd>Bank transfer via Paystack</dd></div>
            <div><dt>Pickup</dt><dd>{PICKUP.date.replace(' 2026', '')} · {listing.area} Area 11</dd></div>
            <div><dt>Status</dt><dd><span className="opill opill--blue">Protected · held</span></dd></div>
          </dl>
          <p className="res__note"><ChatIcon size={16} /> Receipt sent on WhatsApp to 0816 000 2290. Email copy on its way.</p>
          <div className="res__actions">
            <Link to="/account" className="btn btn--orange">View dashboard</Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="page res">
      <div className="res__card">
        <span className="res__icon res__icon--bad"><XIcon size={24} /></span>
        <p className="eyebrow eyebrow--red">Payment didn't go through</p>
        <h1>No money was taken</h1>
        <p className="res__lead">Your bank declined the card payment (insufficient funds or a daily limit). Your booking is kept for 30 minutes so you can try again.</p>
        <div className="res__stack">
          <Link to={`/checkout/${listing.slug}`} className="btn btn--orange">Try again</Link>
          <Link to={`/checkout/${listing.slug}`} className="btn btn--outline">Pay by bank transfer or USSD instead</Link>
          <Link to={`/booking/confirmed/${listing.slug}`} className="res__link">Switch to pay on pickup</Link>
        </div>
        <p className="res__fine">If you were debited, it reverses automatically within 24 hours. <Link to="/help">Get help</Link></p>
      </div>
    </main>
  )
}

/* ---------- 3. Booking confirmed ---------- */
export function BookingConfirmed() {
  const { slug = DEFAULT_PRODUCT } = useParams()
  const listing = getListing(slug)
  const [cancelled, setCancelled] = useState(false)
  usePageTitle('Booking sent')
  if (!listing) return <NotFound />

  return (
    <main className="page res">
      <div className="res__card res__card--wide">
        <span className="res__icon res__icon--ok"><CheckIcon size={26} /></span>
        <p className="eyebrow">{cancelled ? 'Booking cancelled' : 'Booking request sent'}</p>
        <h1>{cancelled ? 'Your booking was cancelled' : <>You're booked in with {listing.business}</>}</h1>
        <p className="res__lead">{cancelled ? 'Nothing was charged. You can book again any time.' : 'The vendor has your request and will confirm on WhatsApp, usually within an hour. You pay them directly at pickup.'}</p>

        <div className="bc-item">
          <div className="bc-item__top">
            <img src={`/photos/${listing.photo}.jpg`} alt="" />
            <span><b>{listing.title}</b><small>Qty 1 · Pickup in store</small></span>
            <strong>{formatPrice(listing.price)}</strong>
          </div>
          <dl className="res__table res__table--flush">
            <div><dt>Booking reference</dt><dd>TCM-24817</dd></div>
            <div><dt>Pickup date</dt><dd>{PICKUP.date}</dd></div>
            <div><dt>Store address</dt><dd>{listing.area} Area 11, Abuja</dd></div>
            <div><dt>Status</dt><dd><span className={`opill ${cancelled ? 'opill--red' : 'opill--amber'}`}>{cancelled ? 'Cancelled' : 'Awaiting vendor'}</span></dd></div>
          </dl>
        </div>

        {!cancelled && (
          <>
            <h2 className="bc-next">What happens next</h2>
            <ol className="bc-steps">
              <li><i className="is-dark">1</i><span><b>Vendor confirms</b><small>{listing.business} checks stock and messages you on WhatsApp.</small></span></li>
              <li><i>2</i><span><b>Pick up and pay directly</b><small>Inspect the item before you pay. No middleman.</small></span></li>
              <li><i>3</i><span><b>Leave a review</b><small>Your verified review helps other buyers in Abuja choose with confidence.</small></span></li>
            </ol>
          </>
        )}

        <div className="res__actions">
          <Link to="/bookings/TCM-24790" className="btn btn--orange">View my bookings</Link>
          <a href={wa('09026125502')} className="btn btn--dark">Message vendor</a>
        </div>
        {!cancelled && <p className="res__fine">Changed your mind? <button type="button" className="res__linkbtn" onClick={() => setCancelled(true)}>Cancel this booking</button></p>}
      </div>
    </main>
  )
}

/* ---------- 4. Booking detail ---------- */
export function BookingDetail() {
  const { ref } = useParams()
  const b = BOOKINGS[ref]
  const [status, setStatus] = useState('confirmed')
  usePageTitle(b ? `Booking ${b.ref}` : 'Booking')
  if (!b) return <NotFound />

  const cancelled = status === 'cancelled'
  const steps = [
    { t: 'Requested', s: b.requested, done: true },
    { t: 'Confirmed', s: 'By the studio', done: !cancelled },
    { t: 'Appointment', s: b.appointment, done: false },
    { t: 'Review', s: 'After your visit', done: false },
  ]

  return (
    <main className="page bd">
      <Link to="/account" className="co__back"><ArrowLeftIcon size={14} /> My bookings</Link>
      <p className="eyebrow">Booking {b.ref}</p>
      <div className="bd__title">
        <h1>{b.title}</h1>
        <span className={`opill ${cancelled ? 'opill--red' : 'opill--green'}`}>{cancelled ? 'Cancelled' : 'Confirmed'}</span>
      </div>

      <div className="bd__grid">
        <div className="bd__main">
          <section className="co-card">
            <h2>Progress</h2>
            <ol className="progress">
              {steps.map((s) => (
                <li key={s.t} className={s.done ? 'is-done' : ''}><i /><b>{s.t}</b><small>{s.s}</small></li>
              ))}
            </ol>
          </section>

          <section className="co-card">
            <div className="bd-opt">
              <img src={`/photos/${b.photo}.jpg`} alt="" />
              <span><b>{b.option}</b><small>{b.optionText}</small></span>
              <strong>{formatPrice(b.amount)}</strong>
            </div>
            <dl className="bd-facts">
              <div><dt>Date &amp; time</dt><dd>{b.when}</dd></div>
              <div><dt>Payment</dt><dd>{b.pay}</dd></div>
              <div><dt>Address</dt><dd>{b.address}</dd></div>
              <div><dt>Your note</dt><dd>{b.note}</dd></div>
            </dl>
          </section>
        </div>

        <aside className="bd__side">
          <div className="bd-biz">
            <div className="bd-biz__top">
              <img src={`/photos/${b.photo}.jpg`} alt="" />
              <span><b>{b.business}</b><small><VerifiedIcon size={12} /> Verified · <StarIcon size={11} /> {b.rating.toFixed(1)}</small></span>
            </div>
            <div className="bd-biz__btns">
              <a href={wa(b.whatsapp)} className="btn btn--orange">WhatsApp</a>
              <a href={`tel:${b.whatsapp}`} className="btn btn--outline-light">Call</a>
            </div>
            <a href="https://maps.google.com/?q=Maitama+Abuja" target="_blank" rel="noreferrer" className="bd-biz__dir">Get directions</a>
          </div>

          <div className="co-card bd-change">
            <h3>Need to change plans?</h3>
            {cancelled ? (
              <p className="co-sub">This booking has been cancelled. Nothing was charged.</p>
            ) : (
              <>
                <Link to={`/book/${b.slug}`} className="btn btn--outline">Reschedule</Link>
                <button type="button" className="btn btn--danger" onClick={() => setStatus('cancelled')}>Cancel booking</button>
                <small>Free to cancel until {b.cancelBy}</small>
              </>
            )}
          </div>
        </aside>
      </div>
    </main>
  )
}

/* ---------- 5. Confirm receipt ---------- */
export function ConfirmReceipt() {
  const { ref } = useParams()
  const o = ORDERS[ref]
  const [released, setReleased] = useState(false)
  usePageTitle(o ? `Confirm ${o.title}` : 'Confirm receipt')
  if (!o) return <NotFound />

  const steps = o.steps.map((s, i) => (released && i === 3 ? { ...s, s: 'Sent to the vendor', done: true } : s))

  return (
    <main className="page bd">
      <Link to="/account" className="co__back"><ArrowLeftIcon size={14} /> My bookings</Link>
      <p className="eyebrow">Order {o.ref}</p>
      <div className="bd__title">
        <h1>{o.title}</h1>
        <span className={`opill ${released ? 'opill--green' : 'opill--amber'}`}>{released ? 'Payment released' : 'Awaiting your confirmation'}</span>
      </div>

      <section className="co-card cr-steps">
        <ol className="progress">
          {steps.map((s) => (
            <li key={s.t} className={s.done ? 'is-done' : ''}><i /><b>{s.t}</b><small>{s.s}</small></li>
          ))}
        </ol>
      </section>

      <div className="bd__grid">
        <section className="co-card cr-ask">
          {released ? (
            <>
              <span className="res__icon res__icon--ok"><CheckIcon size={26} /></span>
              <h2>Thanks. Payment released.</h2>
              <p className="co-sub">{formatPrice(o.amount)} is on its way to {o.business}. Share how it went to help other buyers.</p>
              <Link to={`/review/${o.slug}`} className="btn btn--orange">Write a review <ArrowRightIcon size={16} /></Link>
            </>
          ) : (
            <>
              <h2>{o.business} says you collected your phone. Did you get it?</h2>
              <p className="co-sub">Check it works and matches the listing. Confirming releases your payment to the vendor. You can still report a problem for 48 hours.</p>
              <button type="button" className="btn btn--orange" onClick={() => setReleased(true)}>Yes, I got it. Release payment</button>
              <Link to={`/orders/${o.ref}/dispute`} className="btn btn--outline cr-ask__report">Report a problem</Link>
              <p className="co-fine">Payment releases automatically in <b>47 hours</b> if you do nothing.</p>
            </>
          )}
        </section>

        <aside className="bd__side">
          <div className="bd-biz">
            <p className="co-summary__eyebrow">Your payment</p>
            <b className="cr-amount">{formatPrice(o.amount)}</b>
            <p className="cr-held">{released ? 'Released to the vendor' : 'Held safely by our payment partner'}</p>
            <div className="bd-biz__top">
              <img src={`/photos/${o.photo}.jpg`} alt="" />
              <span><b>{o.business}</b><small>Collected {o.collected} · {o.area}</small></span>
            </div>
            <div className="bd-biz__btns">
              <a href={wa(o.whatsapp)} className="btn btn--orange">WhatsApp</a>
              <a href={`tel:${o.whatsapp}`} className="btn btn--outline-light">Call</a>
            </div>
          </div>
          <div className="co-card">
            <h3><ShieldIcon size={16} /> You're protected</h3>
            <p className="co-sub">If the phone is faulty, fake or not as described, report it within 48 hours. Payout to the vendor pauses while we look into it.</p>
          </div>
        </aside>
      </div>
    </main>
  )
}

/* ---------- 6. Open a dispute ---------- */
export function OpenDispute() {
  const { ref } = useParams()
  const o = ORDERS[ref]
  const [reason, setReason] = useState(2)
  const [details, setDetails] = useState('')
  const [photos, setPhotos] = useState([])
  const [fix, setFix] = useState(1)
  const [sent, setSent] = useState(false)
  usePageTitle('Report a problem')
  if (!o) return <NotFound />

  const addPhotos = (e) => {
    const files = Array.from(e.target.files || []).slice(0, 3 - photos.length)
    setPhotos((p) => [...p, ...files.map((f) => URL.createObjectURL(f))])
    e.target.value = ''
  }

  if (sent) {
    return (
      <main className="page res">
        <div className="res__card">
          <span className="res__icon res__icon--ok"><CheckCircleIcon size={28} /></span>
          <p className="eyebrow">Report received</p>
          <h1>We're looking into it</h1>
          <p className="res__lead">Payout to {o.business} is paused. Our team replies on WhatsApp within 24 hours. Case reference DSP-3081.</p>
          <div className="res__actions">
            <Link to={`/orders/${o.ref}/confirm`} className="btn btn--orange">Back to order</Link>
            <a href={wa(o.whatsapp)} className="btn btn--dark">Message vendor</a>
          </div>
        </div>
      </main>
    )
  }

  const valid = details.trim().length >= 10

  return (
    <main className="page dp">
      <Link to={`/orders/${o.ref}/confirm`} className="co__back"><ArrowLeftIcon size={14} /> Back to order</Link>
      <div className="dp__grid">
        <form className="co-card dp__form" onSubmit={(e) => { e.preventDefault(); if (valid) setSent(true) }}>
          <p className="eyebrow eyebrow--red">Report a problem</p>
          <h1>What went wrong?</h1>
          <p className="co-sub">Payout to the vendor pauses as soon as you submit.</p>

          <div className="dp-reasons" role="radiogroup">
            {DISPUTE_REASONS.map((r, i) => (
              <button type="button" key={r} role="radio" aria-checked={reason === i} className={reason === i ? 'is-on' : ''} onClick={() => setReason(i)}>
                <i />{r}
              </button>
            ))}
          </div>

          <label className="co-field">
            <span>Tell us more</span>
            <textarea rows={4} value={details} onChange={(e) => setDetails(e.target.value)} placeholder="What happened? Include anything that helps us decide." />
          </label>

          <div className="co-field">
            <span>Photos or video</span>
            <div className="dp-photos">
              {photos.map((src) => <img key={src} src={src} alt="" />)}
              {photos.length < 3 && (
                <label className="dp-add"><PlusIcon size={14} /> Add<input type="file" accept="image/*,video/*" multiple onChange={addPhotos} /></label>
              )}
            </div>
          </div>

          <div className="co-field">
            <span>What would fix this?</span>
            <div className="dp-fix">
              {DISPUTE_FIXES.map((f, i) => (
                <button type="button" key={f} className={fix === i ? 'is-on' : ''} onClick={() => setFix(i)}>{f}</button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn btn--dark dp__submit" disabled={!valid}>Submit report</button>
          {!valid && <p className="co-fine">Add a few words about what happened to submit.</p>}
        </form>

        <aside className="bd__side">
          <div className="co-card dp-order">
            <img src={`/photos/${o.photo}.jpg`} alt="" />
            <span><b>{o.title}</b><small>{o.ref} · {formatPrice(o.amount)} · paid online</small></span>
            <p className="opill opill--blue">Protected · {o.hoursLeft ?? 40} hours left to report</p>
          </div>
          <div className="bd-biz">
            <h3>Quicker: talk to the vendor first</h3>
            <p>Many problems are fixed in one message. Your protection still applies while you chat.</p>
            <div className="bd-biz__btns">
              <a href={wa(o.whatsapp)} className="btn btn--orange">WhatsApp</a>
              <a href={`tel:${o.whatsapp}`} className="btn btn--outline-light"><PhoneIcon size={14} /> Call</a>
            </div>
          </div>
        </aside>
      </div>
    </main>
  )
}
