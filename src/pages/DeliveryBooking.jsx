import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import NotFound from './NotFound'
import PayModal from '../components/PayModal'
import { VerifiedIcon, StarIcon, ArrowRightIcon } from '../components/Icons'
import { getListing } from '../api/listings'
import { createDelivery } from '../data/deliveryStore'
import { DELIVERY_PLACES, DELIVERY_RATES, deliveryKm, deliveryPrice } from '../data/vendorTypes'
import { formatPrice } from '../utils/formatPrice'
import { usePageTitle } from '../hooks/usePageTitle'
import './ServiceBooking.css'
import './LessonBooking.css'

const AREAS = Object.keys(DELIVERY_PLACES)
const LIMIT = { Bike: 'Up to 10 kg', Car: 'Up to 30 kg', Van: 'Moving and large loads' }

// The customer sets pickup and drop-off, sees the price by distance, pays, then tracks the job.
export default function DeliveryBooking() {
  const { slug } = useParams()
  const listing = getListing(slug)
  usePageTitle(listing ? `Book ${listing.title}` : 'Book a delivery')
  const navigate = useNavigate()
  const [vehicle, setVehicle] = useState(slug === 'van-moving' ? 'Van' : 'Bike')
  const [f, setF] = useState({ from: 'Garki', to: 'Gwarinpa', pickup: '', dropoff: '', item: '', receiver: '', phone: '', fragile: false })
  const [paying, setPaying] = useState(false)
  const [failed, setFailed] = useState(false)
  if (!listing) return <NotFound />

  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const same = f.from === f.to
  const km = same ? 1.5 : deliveryKm(f.from, f.to)
  const price = deliveryPrice(km, vehicle)
  const submit = (e) => { e.preventDefault(); setFailed(false); setPaying(true) }
  const finish = () => {
    const job = createDelivery({ title: listing.title, business: listing.business, photo: listing.photo, vehicle, km, price, ...f })
    navigate(`/account/deliveries/${job.ref}`)
  }

  return (
    <>
      <section className="sb-hero">
        <img src={`/photos/${listing.photo}.jpg`} alt="" />
        <div className="sb-hero__tint" />
        <div className="page sb-hero__inner">
          <nav aria-label="Breadcrumb"><Link to="/services">Services</Link> / <span>{listing.title}</span></nav>
          <p className="sb-hero__eyebrow">Delivery · {listing.category}</p>
          <h1>{listing.title}</h1>
          <p className="sb-hero__pills">
            <Link to="/business/swift-dispatch-abuja">{listing.business} <VerifiedIcon size={14} /></Link>
            <span><StarIcon size={13} /> {listing.rating.toFixed(1)} · 52 reviews</span>
          </p>
        </div>
      </section>

      <form className="page sb" onSubmit={submit}>
        <div className="sb__main">
          <section className="sb-card">
            <p className="eyebrow">Step 1</p>
            <h2>Pickup and drop-off</h2>
            <div className="lb-fields">
              <label>Pickup area<select value={f.from} onChange={set('from')}>{AREAS.map((a) => <option key={a}>{a}</option>)}</select></label>
              <label>Drop-off area<select value={f.to} onChange={set('to')}>{AREAS.map((a) => <option key={a}>{a}</option>)}</select></label>
              <label>Pickup address<input value={f.pickup} onChange={set('pickup')} placeholder="e.g. Shop 7, Area 11 Plaza" required /></label>
              <label>Drop-off address<input value={f.dropoff} onChange={set('dropoff')} placeholder="e.g. 14 Third Avenue" required /></label>
            </div>
            <p className="sb-note">{same ? 'Same-area trips are priced as 1.5 km.' : `Estimated distance: ${km} km. The rider confirms the exact route.`}</p>
          </section>

          <section className="sb-card">
            <p className="eyebrow">Step 2</p>
            <h2>What are we carrying?</h2>
            <div className="sb-options" role="radiogroup">
              {DELIVERY_RATES.map((r) => (
                <button type="button" key={r.v} role="radio" aria-checked={vehicle === r.v} className={vehicle === r.v ? 'is-on' : ''} onClick={() => setVehicle(r.v)}>
                  <i /><span><b>{r.v}</b><small>{LIMIT[r.v]}</small></span><strong>{formatPrice(deliveryPrice(km, r.v))}</strong>
                </button>
              ))}
            </div>
            <div className="lb-fields">
              <label className="lb-wide">Describe the item<input value={f.item} onChange={set('item')} placeholder="e.g. Boxed cake, about 2 kg" required /></label>
              <label className="lb-wide" style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 600 }}><input type="checkbox" checked={f.fragile} onChange={set('fragile')} style={{ width: 'auto' }} /> It is fragile, handle with care</label>
            </div>
          </section>

          <section className="sb-card">
            <p className="eyebrow">Step 3</p>
            <h2>Who receives it?</h2>
            <div className="lb-fields">
              <label>Receiver's name<input value={f.receiver} onChange={set('receiver')} required /></label>
              <label>Receiver's phone<input type="tel" value={f.phone} onChange={set('phone')} placeholder="080 0000 0000" required /></label>
            </div>
            <p className="sb-note">You get a 4-digit delivery code after paying. Give it to the receiver. The rider hands the parcel over only against that code.</p>
          </section>
        </div>

        <aside className="sb-summary">
          <p className="eyebrow">Your delivery</p>
          <div className="sb-summary__item"><img src={`/photos/${listing.photo}.jpg`} alt="" /><div><b>{listing.title}</b><span>{listing.business}</span></div></div>
          <dl>
            <div><dt>Route</dt><dd>{f.from} → {f.to}</dd></div>
            <div><dt>Distance</dt><dd>{km} km</dd></div>
            <div><dt>Vehicle</dt><dd>{vehicle}</dd></div>
            <div><dt>Payment</dt><dd>Now, held until delivered</dd></div>
          </dl>
          <div className="sb-total"><span>Total</span><b>{formatPrice(price)}</b></div>
          <button type="submit" className="btn btn--orange">Pay {formatPrice(price)} and book <ArrowRightIcon size={16} /></button>
          {failed && <p role="alert" style={{ margin: 0, color: '#c0392b', fontSize: 13 }}>Payment did not go through. Nothing was charged. Try again.</p>}
          <p className="sb-note">Your money is held safely and released to the rider's business only after the receiver confirms with the code.</p>
        </aside>
      </form>
      {paying && <PayModal amount={price} title={`${vehicle} delivery · ${f.from} to ${f.to}`} onClose={() => setPaying(false)} onFail={() => { setPaying(false); setFailed(true) }} onSuccess={finish} />}
    </>
  )
}
