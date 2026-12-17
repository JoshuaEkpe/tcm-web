import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import ListingCard from '../components/ListingCard'
import { ArrowRightIcon, BagIcon, BoxIcon, TagIcon, SparkleIcon } from '../components/Icons'
import { getListings } from '../api/listings'
import { formatPrice } from '../utils/formatPrice'
import { usePageTitle } from '../hooks/usePageTitle'
import './Products.css'

const CHIPS = ['Electronics & Gadgets', 'Fashion & Clothing', 'Health & Pharmacy']

export default function Products() {
  usePageTitle('Products')

  // The three products shown in Daniel's design
  const products = ['nova-x5-5g-smartphone', 'pulse-pro-wireless-headphones', 'ayo-structured-leather-tote']
    .map((slug) => getListings().find((l) => l.slug === slug))
  const featured = products[0]

  return (
    <>
      <PageHero
        tone="blue"
        photo="phone"
        eyebrowIcon={<BagIcon size={15} />}
        eyebrow="Shop local, shop trusted"
        title={<>Good products.<br />Better local finds.</>}
        text="Browse fashion, electronics, beauty, home essentials and more from verified sellers across Abuja."
        cta="Browse products"
        ctaTo="/search?type=product"
        circleIcon={<BagIcon />}
        statValue={`${products.length}+`}
        statLabel="quality products"
        pill="Ready to discover"
      />

      <nav className="chipbar" aria-label="Product categories">
        <div className="page">
          {CHIPS.map((name) => (
            <Link key={name} to={`/search?type=product&category=${encodeURIComponent(name)}`}>
              {name}
            </Link>
          ))}
        </div>
      </nav>

      <section className="pp page">
        <Link to={`/listing/${featured.slug}`} className="find">
          <img src={`/photos/${featured.photo}.jpg`} alt={featured.title} />
          <div className="find__body">
            <p className="find__eyebrow"><SparkleIcon size={15} /> Featured local find</p>
            <h2>{featured.title}</h2>
            <p className="find__text">
              A fast, reliable 5G smartphone with a bright display, all-day battery,
              dual SIM support and a crisp everyday camera system.
            </p>
            <strong>{formatPrice(featured.price)}</strong>
            <span className="btn btn--orange">View product <ArrowRightIcon size={16} /></span>
          </div>
        </Link>

        <div className="pp__head">
          <div>
            <p className="pp__eyebrow"><BoxIcon size={15} /> Curated marketplace</p>
            <h2>All products</h2>
          </div>
          <span className="pp__count"><TagIcon size={15} /> {products.length} listings</span>
        </div>

        <div className="pp__grid">
          {products.map((l) => <ListingCard key={l.id} listing={l} />)}
        </div>
      </section>
    </>
  )
}
