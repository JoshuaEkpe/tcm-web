import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import NotFound from './NotFound'
import { getDelivery, updateDelivery } from '../data/deliveryStore'
import { formatPrice } from '../utils/formatPrice'
import { usePageTitle } from '../hooks/usePageTitle'
import './LessonHome.css'

const STAGES = [['Request sent', 'We found a rider'], ['Rider assigned', 'On the way to pickup'], ['Picked up', 'Item is with the rider'], ['On the way', 'Heading to the drop-off'], ['Delivered', 'Receiver gave the code']]
const RIDERS = { Bike: ['Emeka O.', 'ABJ 482 KD'], Car: ['Chuka N.', 'ABC 214 XA'], Van: ['Musa T.', 'LND 551 AA'] }

// The customer's page for one delivery: live stage, the rider, and the 4-digit code the receiver gives on arrival.
export default function DeliveryTrack() {
  const { ref } = useParams()
  const [job, setJob] = useState(() => getDelivery(ref))
  usePageTitle(job ? `Delivery ${job.ref}` : 'Delivery')

  // DEMO ONLY: the job moves along by itself every few seconds. With the backend the rider moves it on their dispatch board.
  useEffect(() => {
    if (!job || job.stage >= 3) return undefined
    const t = setTimeout(() => setJob(updateDelivery(ref, { stage: job.stage + 1 })), 3500)
    return () => clearTimeout(t)
  }, [job, ref])

  if (!job) return <NotFound />
  const [rider, plate] = RIDERS[job.vehicle] || RIDERS.Bike
  const done = job.stage >= 4

  return (
    <main className="page lh">
      <Link to="/account" className="co__back">← My bookings</Link>
      <p className="eyebrow">Delivery {job.ref}</p>
      <div className="lh__title">
        <h1>{job.from} → {job.to}</h1>
        <span className={`opill ${done ? 'opill--green' : 'opill--blue'}`}>{done ? 'Delivered' : STAGES[job.stage][0]}</span>
      </div>

      <ol className="lh__steps" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
        {STAGES.map(([t, s], i) => <li key={t} className={i <= job.stage ? 'is-done' : ''}><i /><b>{t}</b><small>{i <= job.stage ? s : 'Waiting'}</small></li>)}
      </ol>

      <div className="lh__grid">
        <section className="co-card" style={{ display: 'grid', gap: 16 }}>
          <h2>Delivery code</h2>
          <p className="lh__sys" style={{ margin: 0 }}>Give this code to <b>{job.receiver}</b>. The rider hands over the parcel only when they say it. Do not share it with anyone else.</p>
          <p style={{ margin: 0, fontSize: 56, fontWeight: 800, letterSpacing: '.3em' }}>{job.code}</p>
          {!done && job.stage >= 3 && (
            <button type="button" className="btn btn--orange" onClick={() => setJob(updateDelivery(ref, { stage: 4 }))}>Demo: receiver gives the code</button>
          )}
          {done && <p className="lh__paid">✓ Delivered. Payment released to {job.business}.</p>}
        </section>

        <aside className="lh__side">
          <section className="co-card">
            <h2>Rider</h2>
            {job.stage >= 1 ? (
              <>
                <p style={{ margin: 0 }}><b>{rider}</b> · {job.vehicle}<br /><small>{plate} · {job.business}</small></p>
                <a href="https://wa.me/2349026125502" target="_blank" rel="noreferrer" className="btn btn--dark">WhatsApp the rider</a>
              </>
            ) : <small>Finding the nearest rider…</small>}
          </section>
          <section className="co-card">
            <h2>Details</h2>
            <dl className="lh__facts">
              <div><dt>Item</dt><dd>{job.item}{job.fragile ? ' (fragile)' : ''}</dd></div>
              <div><dt>Pickup</dt><dd>{job.pickup}</dd></div>
              <div><dt>Drop-off</dt><dd>{job.dropoff}</dd></div>
              <div><dt>Distance</dt><dd>{job.km} km</dd></div>
              <div><dt>Paid</dt><dd>{formatPrice(job.price)} · {done ? 'released' : 'held safely'}</dd></div>
            </dl>
          </section>
        </aside>
      </div>
    </main>
  )
}
