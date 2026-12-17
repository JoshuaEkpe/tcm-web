import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ListingCard from '../components/ListingCard'
import {
  ArrowRightIcon, ArrowLeftIcon, ArrowRightChevron, ClockIcon, FlameIcon, QuoteIcon,
  SearchIcon, ShieldIcon, PinIcon, StarIcon, VerifiedIcon,
  BagIcon, SparkleIcon, HeadphonesIcon, BuildingIcon, StoreIcon, UsersIcon,
} from '../components/Icons'
import { getListings } from '../api/listings'
import { CATEGORY_CARDS, VENDORS, TESTIMONIALS, HERO_SLIDES } from '../data/sampleListings'
import { formatPrice } from '../utils/formatPrice'
import { usePageTitle } from '../hooks/usePageTitle'
import './Home.css'

const CATEGORY_ICONS = {
  bag: BagIcon, sparkle: SparkleIcon, headphones: HeadphonesIcon,
  building: BuildingIcon, store: StoreIcon, users: UsersIcon,
}

const STATS = [
  { value: '100%', label: 'Verified-first' },
  { value: '4+', label: 'Featured vendors' },
  { value: '8+', label: 'Live listings' },
  { value: '5+', label: 'Customer reviews' },
]

const STEPS = [
  { n: '01', Icon: SearchIcon, title: 'Search', text: 'Tell us what you need and where you are.' },
  { n: '02', Icon: ShieldIcon, title: 'Compare', text: 'Review profiles, prices, photos and ratings.' },
  { n: '03', Icon: ArrowRightIcon, title: 'Connect', text: 'Call or WhatsApp the business directly.' },
]

const CTA_FACTS = [
  { big: 'Free', small: 'to get started' },
  { big: '24/7', small: 'online visibility' },
  { big: 'Direct', small: 'buyer enquiries' },
  { big: 'Verified', small: 'trust badge' },
]

function SectionHead({ eyebrow, title, sub, to, linkText = 'View all', dark }) {
  return (
    <div className={`head${dark ? ' head--dark' : ''}`}>
      <div>
        <p className="head__eyebrow">{dark && <FlameIcon size={14} />} {eyebrow}</p>
        <h2>{title}</h2>
        {sub && <p className="head__sub">{sub}</p>}
      </div>
      <Link to={to} className="head__link">
        {linkText} <ArrowRightIcon size={16} />
      </Link>
    </div>
  )
}

function HeroSlider() {
  const [index, setIndex] = useState(0)
  const last = HERO_SLIDES.length - 1

  // Move to the next slide every 5 seconds. Restarts whenever the person clicks.
  useEffect(() => {
    const timer = setTimeout(() => setIndex((i) => (i === last ? 0 : i + 1)), 5000)
    return () => clearTimeout(timer)
  }, [index, last])

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Featured">
      {HERO_SLIDES.map((slide, i) => (
        <img
          key={slide.photo}
          src={`/photos/${slide.photo}.jpg`}
          alt={slide.alt}
          className={`hero__img${i === index ? ' is-active' : ''}`}
          aria-hidden={i !== index}
        />
      ))}
      <div className="hero__tint" />

      <div className="page hero__content">
        {HERO_SLIDES.map((slide, i) => (
          <div key={slide.title} className={`hero__slide${i === index ? ' is-active' : ''}`} aria-hidden={i !== index}>
            <span className="hero__pill">Abuja’s trusted marketplace</span>
            <h1>{slide.title}</h1>
            <p>{slide.text}</p>
            <Link to={slide.to} className="btn btn--orange" tabIndex={i === index ? 0 : -1}>
              {slide.cta} <ArrowRightIcon size={16} />
            </Link>
          </div>
        ))}
      </div>

      <button className="hero__arrow hero__arrow--prev" aria-label="Previous slide"
        onClick={() => setIndex(index === 0 ? last : index - 1)}>
        <ArrowLeftIcon size={18} />
      </button>
      <button className="hero__arrow hero__arrow--next" aria-label="Next slide"
        onClick={() => setIndex(index === last ? 0 : index + 1)}>
        <ArrowRightChevron size={18} />
      </button>

      <div className="hero__dots">
        {HERO_SLIDES.map((slide, i) => (
          <button key={slide.photo} aria-label={`Go to slide ${i + 1}`}
            className={i === index ? 'is-active' : ''} onClick={() => setIndex(i)} />
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  usePageTitle('')

  const listings = getListings()
    // Flash sales: the three featured products on sale, plus one service
  const bySlug = (slug) => listings.find((l) => l.slug === slug)
  const deal = bySlug('nova-x5-5g-smartphone')
  const flash = ['nova-x5-5g-smartphone', 'pulse-pro-wireless-headphones', 'ayo-structured-leather-tote', 'weekend-dining-experience'].map(bySlug)
  const services = ['weekend-dining-experience', 'protective-styling-appointment', 'deep-home-refresh', 'signature-event-styling'].map(bySlug)

  return (
    <>
      <HeroSlider />

      {/* Stats bar */}
      <section className="stats" aria-label="Marketplace at a glance">
        {STATS.map((s) => (
          <div key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </section>

      {/* Categories */}
      <section className="block">
        <div className="page">
          <SectionHead eyebrow="Browse locally" title="What do you need today?" to="/search" />
          <div className="cats">
            {CATEGORY_CARDS.map((c) => {
              const Icon = CATEGORY_ICONS[c.icon]
              return (
                <Link key={c.name} to={`/search?category=${encodeURIComponent(c.name)}`} className="cat">
                  <span className="cat__icon"><Icon size={20} /></span>
                  <h3>{c.name}</h3>
                  <p>{c.text}</p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Deal of the day */}
      <section className="block block--tint">
        <div className="page">
          <SectionHead eyebrow="Today’s deal" title="One standout offer, just for today" to="/search?deals=1" />
          <Link to={`/listing/${deal.slug}`} className="deal">
            <div className="deal__media">
              <img src={`/photos/${deal.photo}.jpg`} alt={deal.title} />
              <span className="deal__badge">Deal of the day</span>
            </div>
            <div className="deal__body">
              <span className="deal__avail"><ClockIcon size={16} /> Available today</span>
              <h3>{deal.title}</h3>
              <p className="deal__text">
                A fast, reliable 5G smartphone with a bright display, all-day battery,
                dual SIM support and a crisp everyday camera system.
              </p>
              <div className="deal__prices">
                <strong>{formatPrice(deal.price)}</strong>
                <s>{formatPrice(deal.oldPrice)}</s>
              </div>
              <span className="btn btn--orange deal__btn">
                Get today’s deal <ArrowRightIcon size={16} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Flash sales */}
      <section className="block block--dark">
        <div className="page">
          <SectionHead dark eyebrow="Flash sales" title="Fast-moving offers"
            sub="Limited offers from verified Abuja vendors." to="/search?deals=1" linkText="See all offers" />
          <div className="grid4">
            {flash.map((l) => <ListingCard key={l.id} listing={l} />)}
          </div>
        </div>
      </section>

      {/* Top vendors */}
      <section className="block">
        <div className="page">
          <SectionHead eyebrow="People you can trust" title="Top vendors" to="/verified-businesses" />
          <div className="vendors">
            {VENDORS.map((v) => (
              <Link key={v.name} to={`/search?q=${encodeURIComponent(v.name)}`} className="vendor">
                <img src={`/photos/${v.photo}.jpg`} alt="" />
                <div>
                  <h3>{v.name} <VerifiedIcon size={16} /></h3>
                  <p>{v.category}</p>
                  <span>
                    <b><StarIcon size={13} /> {v.rating.toFixed(1)}</b>
                    <i><PinIcon size={13} /> {v.area}</i>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular services */}
      <section className="block block--grey">
        <div className="page">
          <SectionHead eyebrow="Help when you need it" title="Popular services" to="/services" />
          <div className="grid4">
            {services.map((l) => <ListingCard key={l.id} listing={l} />)}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="how">
        <div className="page how__inner">
          <div>
            <p className="how__eyebrow">How The Contour Marketing works</p>
            <h2>Search, Compare, Connect.</h2>
            <p className="how__text">
              No middlemen and no hidden process. Find a business, check the evidence,
              and reach out directly.
            </p>
          </div>
          <div className="how__steps">
            {STEPS.map(({ n, Icon, title, text }) => (
              <div key={n} className="how__step">
                <span className="how__n">{n}</span>
                <Icon size={22} />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="block">
        <div className="page">
          <SectionHead eyebrow="Real local experiences" title="Testimonials" to="/how-it-works" />
          <div className="quotes">
            {TESTIMONIALS.map((t, i) => (
              <figure key={t.name} className={`quote${i === 1 ? ' quote--blue' : ''}`}>
                <div className="quote__top">
                  <QuoteIcon size={34} />
                  <span className="quote__stars" aria-label={`${t.stars} out of 5 stars`}>
                    {Array.from({ length: t.stars }, (_, k) => <StarIcon key={k} size={15} />)}
                  </span>
                </div>
                <blockquote>“{t.text}”</blockquote>
                <figcaption>
                  <span className="quote__avatar">{t.name[0]}</span>
                  <span><b>{t.name}</b><small>{t.business}</small></span>
                  {i !== 1 && <VerifiedIcon size={16} />}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="cta-bg">
        <div className="page cta-wrap">
        <div className="cta">
          <div className="cta__text">
            <p className="cta__eyebrow">Call to action</p>
            <h2>Your next customer is already searching.</h2>
            <p>Create a free profile, showcase your products and services, and build trust with verified reviews.</p>
            <Link to="/vendor/apply" className="btn btn--orange">
              List your business <ArrowRightIcon size={16} />
            </Link>
          </div>
          <div className="cta__facts">
            {CTA_FACTS.map((f) => (
              <div key={f.big}><strong>{f.big}</strong><span>{f.small}</span></div>
            ))}
          </div>
        </div>
        </div>
      </section>
    </>
  )
}
