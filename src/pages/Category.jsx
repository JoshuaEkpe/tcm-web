import { Link, useParams } from 'react-router-dom'
import ListingCard from '../components/ListingCard'
import NotFound from './NotFound'
import { ArrowRightIcon, StarIcon, VerifiedIcon } from '../components/Icons'
import { getListing, getListings } from '../api/listings'
import { CATEGORIES, VENDORS } from '../data/sampleListings'
import { CATEGORY_INFO, CATEGORY_PHOTOS } from '../data/pages'
import { slugify } from '../utils/slugify'
import { formatPrice } from '../utils/formatPrice'
import { usePageTitle } from '../hooks/usePageTitle'
import './Category.css'

export default function Category() {
  const { slug } = useParams()
  const name = CATEGORIES.find((c) => slugify(c) === slug)
  usePageTitle(name || 'Category')
  if (!name) return <NotFound />

  const info = CATEGORY_INFO[name]
  const photo = info?.photo || CATEGORY_PHOTOS[name] || 'salon'
  const lead = info?.lead || `Trusted ${name.toLowerCase()} businesses across Abuja, with real prices and verified reviews.`

  // Sample data: the page's own list if it has one, otherwise whatever the catalogue holds for this category.
  const popular = info
    ? info.popular.map(getListing).filter(Boolean)
    : getListings().filter((l) => l.category === name)
  const vendors = info ? info.topRated : VENDORS.filter((v) => v.category === name).map((v) => ({ name: v.name, line: v.category + ' · ' + v.area, rating: v.rating, photo: v.photo }))
  const count = info?.count ?? vendors.length
  const prices = popular.map((l) => l.price)

  const stats = [
    [String(count), 'Verified businesses'],
    [info?.range || (prices.length ? `${formatPrice(Math.min(...prices))} – ${formatPrice(Math.max(...prices))}` : '—'), 'Typical price range'],
    [`${info?.rating || (popular.length ? (popular.reduce((a, l) => a + l.rating, 0) / popular.length).toFixed(1) : '—')} ★`, 'Average rating'],
  ]

  return (
    <>
      <section className="cat-hero">
        <img src={`/photos/${photo}.jpg`} alt="" />
        <div className="cat-hero__tint" />
        <div className="page cat-hero__inner">
          <nav className="cat-hero__crumbs" aria-label="Breadcrumb"><Link to="/search">Browse all</Link> / <span>{name}</span></nav>
          <p className="cat-hero__eyebrow">Category</p>
          <h1>{name}</h1>
          <p className="cat-hero__lead">{lead}</p>
          {info && (
            <div className="cat-hero__chips">
              <Link to={`/search?category=${encodeURIComponent(name)}`} className="is-on">All <b>{info.count}</b></Link>
              {info.subs.map(([label, n]) => (
                <Link key={label} to={`/search?q=${encodeURIComponent(label.split(' ')[0])}&category=${encodeURIComponent(name)}`}>{label} <b>{n}</b></Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="cat-stats">
        {stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
      </section>

      <section className="cat-block page">
        <div className="cat-head">
          <div><p className="eyebrow">Top rated</p><h2>{name.split(' & ')[0]} businesses people trust</h2></div>
          <Link to={`/search?category=${encodeURIComponent(name)}`} className="cat-link">All {count} businesses <ArrowRightIcon size={16} /></Link>
        </div>
        {vendors.length === 0 ? (
          <p className="cat-empty">No verified businesses in this category yet. <Link to="/vendor/apply">Be the first to list.</Link></p>
        ) : (
          <div className="cat-vendors">
            {vendors.map((v) => (
              <Link key={v.name} to={VENDORS.some((x) => x.name === v.name) ? `/business/${slugify(v.name)}` : `/search?q=${encodeURIComponent(v.name)}`} className="cat-vendor">
                <img src={`/photos/${v.photo}.jpg`} alt="" />
                <div>
                  <h3>{v.name} <VerifiedIcon size={14} /></h3>
                  <p>{v.line}</p>
                  <span><StarIcon size={13} /> <b>{v.rating.toFixed(1)}</b>{v.from ? ` · from ${formatPrice(v.from)}` : ''}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="cat-block page">
        <div className="cat-head">
          <div><p className="eyebrow">Book today</p><h2>Popular in {name}</h2></div>
          <Link to={`/search?category=${encodeURIComponent(name)}`} className="cat-link">View all <ArrowRightIcon size={16} /></Link>
        </div>
        {popular.length === 0 ? (
          <p className="cat-empty">Nothing listed here yet. Check back soon, or <Link to="/search">browse everything</Link>.</p>
        ) : (
          <div className="cat-grid">{popular.map((l) => <ListingCard key={l.id} listing={l} />)}</div>
        )}
      </section>

      <section className="page cat-cta-wrap">
        <div className="cat-cta">
          <div>
            <p>{info?.ownerLabel || 'For business owners'}</p>
            <h2>{info?.ownerTitle || `Get found by buyers in ${name}.`}</h2>
            <span>{info?.ownerText || 'List your business free and take bookings straight to WhatsApp.'}</span>
          </div>
          <Link to="/vendor/apply" className="btn btn--orange">List your {info ? 'salon' : 'business'} <ArrowRightIcon size={16} /></Link>
        </div>
      </section>
    </>
  )
}
