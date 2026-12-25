import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ListingCard from '../components/ListingCard'
import NotFound from './NotFound'
import { VerifiedIcon, StarIcon, HeartIcon, ChatIcon, CheckIcon, ShieldOutlineIcon, PinIcon } from '../components/Icons'
import { getListings } from '../api/listings'
import { VENDORS } from '../data/sampleListings'
import { BUSINESS_DETAILS, PRODUCT_REVIEWS, TEACHER_INFO } from '../data/details'
import { slugify } from '../utils/slugify'
import { usePageTitle } from '../hooks/usePageTitle'
import './BusinessProfile.css'

const TABS = ['Listings', 'About', 'Photos', 'Reviews']
const TEACHER_TABS = ['Lessons', 'About the teacher', 'Reviews']

export default function BusinessProfile() {
  const { slug } = useParams()
  const vendor = VENDORS.find((v) => slugify(v.name) === slug)
  const teacher = vendor?.teacher ? TEACHER_INFO[slug] : null
  const [tab, setTab] = useState(teacher ? 'Lessons' : 'Listings')
  const [saved, setSaved] = useState(false)
  usePageTitle(vendor ? vendor.name : 'Business')

  if (!vendor) return <NotFound />

  const info = BUSINESS_DETAILS[slug]
  const items = getListings().filter((l) => l.business === vendor.name)

  return (
    <div className="biz-page">
      <div className="cover">
        <img src={`/photos/${vendor.photo}.jpg`} alt="" />
      </div>

      <div className="page">
        <section className="bhead">
          <img src={`/photos/${vendor.photo}.jpg`} alt="" className="bhead__logo" />
          <div className="bhead__main">
            <p className="bhead__badges">
              <span className="pill-blue"><ShieldOutlineIcon size={13} /> Verified business</span>
              <span className="pill-green">{info.openNow}</span>
            </p>
            <h1>{vendor.name}</h1>
            <p className="bhead__meta">
              <span className="bhead__cat">{vendor.category}</span>
              <span><StarIcon size={14} /> <b>{vendor.rating.toFixed(1)}</b> ({info.reviews} reviews)</span>
              <span>{vendor.area}, Abuja</span>
              <span>On the platform since {info.since}</span>
            </p>
          </div>
          <div className="bhead__actions">
            <a href="https://wa.me/2349026125502" target="_blank" rel="noreferrer" className="btn btn--orange"><ChatIcon size={16} /> WhatsApp</a>
            <a href="tel:+2349026125502" className="btn btn--dark">Call</a>
            <button className={`heart${saved ? ' is-on' : ''}`} onClick={() => setSaved(!saved)} aria-pressed={saved} aria-label="Save business">
              <HeartIcon size={16} />
            </button>
          </div>
        </section>

        <div className="tabs" role="tablist">
          {(teacher ? TEACHER_TABS : TABS).map((name) => (
            <button key={name} role="tab" aria-selected={tab === name} className={tab === name ? 'is-on' : ''} onClick={() => setTab(name)}>
              {name === 'Reviews' ? `Reviews (${info.reviews})` : name}
            </button>
          ))}
        </div>

        <div className="blayout">
          <div className="bmain">
            {(tab === 'Listings' || tab === 'Lessons') && (
              <>
                <div className="bmain__head">
                  <h2>{teacher ? 'Lessons' : 'Listings'} <span>· {items.length}</span></h2>
                  <small>{teacher ? 'First 20 minutes free' : 'Sorted by most booked'}</small>
                </div>
                <div className="bgrid">
                  {items.map((l) => <ListingCard key={l.id} listing={l} />)}
                </div>
              </>
            )}

            {tab === 'About the teacher' && teacher && (
              <>
                <div className="bcard">
                  <h2>{teacher.title}</h2>
                  <p className="about">{vendor.about}</p>
                  <dl className="tinfo">
                    <dt>Experience</dt><dd>{teacher.years}</dd>
                    <dt>Subjects</dt><dd>{teacher.subjects.join(', ')}</dd>
                    <dt>Levels</dt><dd>{teacher.levels.join(' · ')}</dd>
                    <dt>How lessons run</dt><dd>{teacher.modes.join(' · ')}</dd>
                    <dt>Home lessons in</dt><dd>{teacher.areas}</dd>
                  </dl>
                </div>
                <div className="bcard">
                  <h2>How lessons work</h2>
                  <ul className="tlist">{teacher.how.map((t) => <li key={t}><CheckIcon size={15} /> {t}</li>)}</ul>
                </div>
                <div className="bcard">
                  <h2>Prices</h2>
                  <ul className="hours">{teacher.packs.map(([n, d, p]) => <li key={n}><span>{n} <small>· {d}</small></span><b>₦{p.toLocaleString('en-NG')}</b></li>)}</ul>
                </div>
              </>
            )}

            {tab === 'About' && (
              <div className="bcard">
                <h2>About {vendor.name}</h2>
                <p className="about">{vendor.about}</p>
                <p className="about">Every listing on this profile is reviewed by The Contour Marketing team, and buyers can contact the business directly by phone or WhatsApp.</p>
              </div>
            )}

            {tab === 'Photos' && (
              <div className="photos">
                {[...items.map((l) => l.photo), vendor.photo].map((photo, i) => (
                  <img key={i} src={`/photos/${photo}.jpg`} alt="" loading="lazy" />
                ))}
              </div>
            )}

            {tab === 'Reviews' && (
              <div className="reviews-list">
                {PRODUCT_REVIEWS.map((r) => (
                  <figure key={r.name} className="bcard">
                    <span className="stars">{Array.from({ length: r.stars }, (_, i) => <StarIcon key={i} size={15} />)}</span>
                    <blockquote>{r.text}</blockquote>
                    <figcaption><b>{r.name}</b> · {r.note}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>

          <aside className="bside">
            <section className="bcard">
              <h3>{teacher ? 'Contact & areas' : 'Contact & location'}</h3>
              <dl>
                <dt>{teacher ? 'Where' : 'Address'}</dt><dd>{info.address}</dd>
                <dt>Phone / WhatsApp</dt><dd>{info.phone}</dd>
                <dt>Instagram</dt><dd>{info.instagram}</dd>
              </dl>
              <div className="map"><PinIcon size={18} /> Map preview</div>
            </section>

            <section className="bcard">
              <h3>{teacher ? 'Teaching hours' : 'Opening hours'}</h3>
              <ul className="hours">
                {info.hours.map(([day, time]) => (
                  <li key={day}><span>{day}</span><b>{time}</b></li>
                ))}
              </ul>
            </section>

            <section className="why">
              <p>Why it’s verified</p>
              <ul>
                {teacher ? teacher.credentials.map((c) => <li key={c}><CheckIcon size={15} /> {c}</li>) : <li><CheckIcon size={15} /> Business details reviewed</li>}
                {!teacher && <li><CheckIcon size={15} /> Phone number confirmed</li>}
                {!teacher && <li><CheckIcon size={15} /> Location visited by our team</li>}
              </ul>
              <small>Verified by The Contour Marketing · {info.verifiedOn}</small>
            </section>
          </aside>
        </div>
      </div>
    </div>
  )
}
