import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ListingCard from '../components/ListingCard'
import { ArrowRightIcon } from '../components/Icons'
import { getListing } from '../api/listings'
import { DEALS } from '../data/details'
import { formatPrice } from '../utils/formatPrice'
import { usePageTitle } from '../hooks/usePageTitle'
import './Deals.css'

const FILTERS = ['All', 'Ending soon', 'Biggest savings', 'Services']

// Seconds until midnight, so the clock always counts down to the end of today.
function secondsLeftToday() {
  const now = new Date()
  const end = new Date(now)
  end.setHours(24, 0, 0, 0)
  return Math.max(0, Math.floor((end - now) / 1000))
}

function useCountdown() {
  const [left, setLeft] = useState(secondsLeftToday())
  useEffect(() => {
    const timer = setInterval(() => setLeft(secondsLeftToday()), 1000)
    return () => clearInterval(timer)
  }, [])
  return { h: Math.floor(left / 3600), m: Math.floor((left % 3600) / 60), s: left % 60 }
}

const two = (n) => String(n).padStart(2, '0')
const discount = (l) => (l.oldPrice - l.price) / l.oldPrice

export default function Deals() {
  usePageTitle('Today’s deals')
  const [filter, setFilter] = useState('All')
  const time = useCountdown()
  const deal = getListing('nova-x5-5g-smartphone')

  let offers = [...DEALS]
  if (filter === 'Ending soon') offers = offers.filter((l) => l.hoursLeft <= 10)
  if (filter === 'Biggest savings') offers = offers.sort((a, b) => discount(b) - discount(a)).slice(0, 4)
  if (filter === 'Services') offers = offers.filter((l) => l.type === 'service')

  return (
    <>
      <section className="dhero">
        <div className="page dhero__inner">
          <div>
            <p className="dhero__eyebrow">Flash sales</p>
            <h1>Fast-moving offers</h1>
            <p className="dhero__text">Limited offers from verified Abuja vendors. Book before they’re gone.</p>
          </div>
          <div className="clock" aria-label="Time left today">
            <div><b>{two(time.h)}</b><span>Hrs</span></div>
            <div><b>{two(time.m)}</b><span>Min</span></div>
            <div className="clock__sec"><b>{two(time.s)}</b><span>Sec</span></div>
          </div>
        </div>
      </section>

      <div className="page deals">
        <Link to={`/listing/${deal.slug}`} className="dotd">
          <div className="dotd__media">
            <img src={`/photos/${deal.photo}.jpg`} alt={deal.title} />
            <span className="dotd__badge">Deal of the day</span>
          </div>
          <div className="dotd__body">
            <p className="dotd__by">{deal.business} · {deal.area}</p>
            <h2>{deal.title}</h2>
            <p className="dotd__text">A fast, reliable 5G smartphone with a bright display, all-day battery and dual SIM.</p>
            <div className="dotd__price"><b>{formatPrice(deal.price)}</b><s>{formatPrice(deal.oldPrice)}</s></div>
            <div className="dotd__progress">
              <p><span>4 of 10 booked</span><span>6 left</span></p>
              <i><u style={{ width: '40%' }} /></i>
            </div>
            <span className="btn btn--orange dotd__btn">Get today’s deal <ArrowRightIcon size={16} /></span>
          </div>
        </Link>

        <div className="offers__head">
          <h2>All offers <span>· {offers.length}</span></h2>
          <div className="chips">
            {FILTERS.map((name) => (
              <button key={name} className={filter === name ? 'is-on' : ''} onClick={() => setFilter(name)}>{name}</button>
            ))}
          </div>
        </div>
        <div className="offers">
          {offers.map((l) => <ListingCard key={l.id} listing={l} />)}
        </div>

        <aside className="promo">
          <div>
            <h3>Run a deal for your business</h3>
            <p>Premium vendors can add a time-limited offer to any listing.</p>
          </div>
          <Link to="/pricing" className="btn btn--dark">See Premium <ArrowRightIcon size={16} /></Link>
        </aside>
      </div>
    </>
  )
}
