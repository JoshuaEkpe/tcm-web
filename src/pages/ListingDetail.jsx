import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ListingCard from '../components/ListingCard'
import NotFound from './NotFound'
import EnquiryModal from '../components/EnquiryModal'
import {
  HeartIcon, ShareIcon, PinIcon, StarIcon, VerifiedIcon, MinusIcon, PlusIcon, ArrowRightIcon,
  ChatIcon, PhoneIcon, ShieldOutlineIcon, CheckCircleIcon, BoxIcon,
} from '../components/Icons'
import { getListing, getListings } from '../api/listings'
import { LISTING_DETAILS, PRODUCT_REVIEWS, RATING_BARS } from '../data/details'
import { VENDORS } from '../data/sampleListings'
import { slugify } from '../utils/slugify'
import { formatPrice } from '../utils/formatPrice'
import { usePageTitle } from '../hooks/usePageTitle'
import './ListingDetail.css'

const TRUST_ICONS = [ShieldOutlineIcon, ChatIcon, BoxIcon]

// A date input wants "YYYY-MM-DD". Default to tomorrow.
function tomorrow() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().slice(0, 10)
}

export default function ListingDetail() {
  const { slug } = useParams()
  const listing = getListing(slug)
  usePageTitle(listing ? listing.title : 'Listing')

  const [photo, setPhoto] = useState(0)
  const [option, setOption] = useState(0)
  const [qty, setQty] = useState(1)
  const [date, setDate] = useState(tomorrow())
  const [saved, setSaved] = useState(false)
  const [enquiry, setEnquiry] = useState(false)

  if (!listing) return <NotFound />

  const isProduct = listing.type === 'product'
  const isLesson = !!listing.lesson
  const isDelivery = !!listing.delivery
  const details = LISTING_DETAILS[listing.slug] || LISTING_DETAILS['nova-x5-5g-smartphone']
  const vendor = VENDORS.find((v) => v.name === listing.business)
  // Other listings, same type first
  const similar = getListings()
    .filter((l) => l.slug !== listing.slug)
    .sort((a, b) => (b.type === listing.type) - (a.type === listing.type))
    .slice(0, 4)
  const total = listing.price * (isProduct ? qty : 1)
  const save = listing.oldPrice ? listing.oldPrice - listing.price : 0
  const rating = listing.rating

  return (
    <div className="detail">
      <div className="page">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <Link to={isProduct ? '/products' : '/services'}>{isProduct ? 'Products' : 'Services'}</Link> /{' '}
          <Link to={`/search?category=${encodeURIComponent(listing.category)}`}>{listing.category}</Link> / <span>{listing.title}</span>
        </nav>

        <div className="detail__top">
          {/* ---------- Photos ---------- */}
          <div className="gallery">
            <div className="gallery__main">
              <img src={`/photos/${listing.photo}.jpg`} alt={listing.title} />
              <span className="tag tag--dark">{listing.type}</span>
              {listing.featured && <span className="tag tag--orange">Featured</span>}
            </div>
            <div className="gallery__thumbs">
              {[0, 1, 2, 3].map((i) => (
                <button key={i} className={i === photo ? 'is-on' : ''} onClick={() => setPhoto(i)} aria-label={`Photo ${i + 1}`}>
                  <img src={`/photos/${listing.photo}.jpg`} alt="" style={{ objectPosition: ['center', 'left', 'right', 'bottom'][i] }} />
                </button>
              ))}
            </div>
          </div>

          {/* ---------- Info + booking ---------- */}
          <div className="info">
            <div className="info__row">
              <Link to={`/business/${slugify(listing.business)}`} className="info__business">
                {listing.business} {listing.verified && <VerifiedIcon size={15} />}
              </Link>
              <span className="info__actions">
                <button className={saved ? 'is-on' : ''} onClick={() => setSaved(!saved)} aria-pressed={saved} aria-label="Save">
                  <HeartIcon size={16} />
                </button>
                <button aria-label="Share" onClick={() => navigator.clipboard?.writeText(window.location.href)}>
                  <ShareIcon size={16} />
                </button>
              </span>
            </div>

            <h1>{listing.title}</h1>
            <p className="info__meta">
              <span><StarIcon size={14} /> <b>{rating.toFixed(1)}</b></span>
              <a href="#reviews">{details.reviewCount} reviews</a>
              <span className="info__area"><PinIcon size={14} /> {listing.area}, Abuja</span>
            </p>

            <div className="info__price">
              <strong>{formatPrice(listing.price)}</strong>
              {listing.oldPrice && <s>{formatPrice(listing.oldPrice)}</s>}
              {save > 0 && <span className="save">Save {formatPrice(save)}</span>}
            </div>
            <p className="info__text">{details.description}</p>

            <div className="book">
              <div className="book__head">
                <h2>{isProduct ? 'Book this product' : isLesson ? 'Book this lesson' : isDelivery ? 'Book this delivery' : 'Book this service'}</h2>
                <span className="stock">{details.stock}</span>
              </div>

              <div className="book__options">
                {details.options.map(([title, text], i) => (
                  <button key={title} className={i === option ? 'is-on' : ''} onClick={() => setOption(i)}>
                    <b>{title}</b>
                    <span>{text}</span>
                  </button>
                ))}
              </div>

              <div className={`book__fields${isProduct ? '' : ' book__fields--one'}`}>
                {isProduct && (
                  <div>
                    <span className="label">Quantity</span>
                    <div className="stepper">
                      <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Fewer"><MinusIcon size={16} /></button>
                      <b>{qty}</b>
                      <button onClick={() => setQty(Math.min(9, qty + 1))} aria-label="More"><PlusIcon size={16} /></button>
                    </div>
                  </div>
                )}
                <label>
                  <span className="label">Preferred date</span>
                  <input type="date" value={date} min={tomorrow()} onChange={(e) => setDate(e.target.value)} />
                </label>
              </div>

              {listing.rx && (
                <p className="rxnote" role="note"><b>Prescription needed.</b> Bring a valid prescription when you collect. The pharmacist checks it before handing over. Pickup only.</p>
              )}
              <div className="book__total">
                <span>Estimated total{isProduct ? ` (${qty} ${qty === 1 ? 'item' : 'items'})` : ''}</span>
                <b>{formatPrice(total)}</b>
              </div>

              <Link to={isProduct ? `/checkout/${listing.slug}` : isLesson ? `/book-lesson/${listing.slug}` : isDelivery ? `/book-delivery/${listing.slug}` : `/book/${listing.slug}`} className="btn btn--orange book__cta">
                {isLesson ? 'Book a lesson' : isDelivery ? 'Book a delivery' : 'Continue to checkout'} <ArrowRightIcon size={16} />
              </Link>
              <div className="book__contact">
                <a className="btn btn--dark" href="https://wa.me/2349026125502" target="_blank" rel="noreferrer">
                  <ChatIcon size={16} /> WhatsApp vendor
                </a>
                <a className="btn btn--outline" href="tel:+2349026125502">
                  <PhoneIcon size={16} /> Call vendor
                </a>
              </div>
            </div>

            <p className="info__ask">Have a question first? <button type="button" className="info__link" onClick={() => setEnquiry(true)}>Send an enquiry</button></p>
            <ul className="trust">
              {details.trust.map((text, i) => {
                const Icon = TRUST_ICONS[i]
                return <li key={text}><Icon size={15} /> {text}</li>
              })}
            </ul>
          </div>
        </div>

        {/* ---------- Specs + vendor ---------- */}
        <div className="detail__mid">
          <section className="specs">
            <p className="eyebrow">{isProduct ? 'Specifications' : 'Details'}</p>
            <h2>{details.specsTitle}</h2>
            <dl>
              {details.specs.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </section>

          <aside className="seller">
            <p className="seller__eyebrow">{isProduct ? 'Sold by' : 'Provided by'}</p>
            <div className="seller__head">
              <img src={`/photos/${vendor ? vendor.photo : listing.photo}.jpg`} alt="" />
              <div>
                <h3>{listing.business} <VerifiedIcon size={16} /></h3>
                <p>{listing.category} · {listing.area}</p>
              </div>
            </div>
            <p className="seller__text">{vendor ? vendor.about : ''}</p>
            <div className="seller__stats">
              <div><b>{rating.toFixed(1)}</b><span>Rating</span></div>
              <div><b>{listings3(listing.business)}</b><span>Listings</span></div>
              <div><b>~1h</b><span>Replies</span></div>
            </div>
            <Link to={`/business/${slugify(listing.business)}`} className="btn btn--orange seller__btn">
              {isProduct ? 'Visit store' : 'View profile'}
            </Link>
          </aside>
        </div>

        {/* ---------- Reviews ---------- */}
        <section className="reviews" id="reviews">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Real buyer reviews</p>
              <h2>What buyers are saying</h2>
            </div>
            <Link to={`/review/${listing.slug}`} className="btn btn--dark">Write a review</Link>
          </div>

          <div className="reviews__grid">
            <div className="score">
              <strong>{rating.toFixed(1)}</strong>
              <span className="stars">{[1, 2, 3, 4, 5].map((i) => <StarIcon key={i} size={16} />)}</span>
              <p>Based on {details.reviewCount} verified reviews</p>
              {RATING_BARS.map(([n, count]) => (
                <div key={n} className="bar">
                  <span>{n}</span>
                  <i><u style={{ width: `${(count / 20) * 100}%` }} /></i>
                  <span>{count}</span>
                </div>
              ))}
            </div>
            {PRODUCT_REVIEWS.map((r) => (
              <figure key={r.name} className="review">
                <span className="stars">{Array.from({ length: r.stars }, (_, i) => <StarIcon key={i} size={16} />)}</span>
                <blockquote>{r.text}</blockquote>
                <figcaption>
                  <span className="avatar">{r.name[0]}</span>
                  <span><b>{r.name}</b><small>{r.note}</small></span>
                  <em><CheckCircleIcon size={12} /> Verified booking</em>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ---------- Similar ---------- */}
        <section className="similar">
          <div className="sec-head">
            <div>
              <p className="eyebrow">You may also like</p>
              <h2>Similar local finds</h2>
            </div>
            <Link to="/search" className="sec-link">View all <ArrowRightIcon size={16} /></Link>
          </div>
          <div className="similar__grid">
            {similar.map((l) => <ListingCard key={l.id} listing={l} />)}
          </div>
        </section>
      </div>
      {enquiry && <EnquiryModal listing={listing} onClose={() => setEnquiry(false)} />}
    </div>
  )
}

// How many listings a business has in the sample data
function listings3(business) {
  return getListings().filter((l) => l.business === business).length
}
