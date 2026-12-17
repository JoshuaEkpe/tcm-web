import { Link } from 'react-router-dom'
import { PinIcon, StarIcon, VerifiedIcon } from './Icons'
import { formatPrice } from '../utils/formatPrice'
import './ListingCard.css'

// One product or service card. Used on the home page and the search results.
export default function ListingCard({ listing }) {
  const { slug, title, type, business, verified, rating, price, oldPrice, area, photo, featured } = listing

  return (
    <Link to={`/listing/${slug}`} className="card">
      <div className="card__media">
        <img src={`/photos/${photo}.jpg`} alt={title} loading="lazy" />
        <span className="card__tag card__tag--type">{type}</span>
        {featured && <span className="card__tag card__tag--featured">Featured</span>}
      </div>

      <div className="card__body">
        <div className="card__top">
          <span className="card__business">
            {business}
            {verified && <VerifiedIcon size={14} />}
          </span>
          <span className="card__rating">
            <StarIcon size={13} /> {rating.toFixed(1)}
          </span>
        </div>

        <h3 className="card__title">{title}</h3>

        <div className="card__bottom">
          <div>
            <div className="card__price">{formatPrice(price)}</div>
            {oldPrice && <s className="card__old">{formatPrice(oldPrice)}</s>}
          </div>
          <span className="card__area">
            <PinIcon size={13} /> {area}
          </span>
        </div>
      </div>
    </Link>
  )
}
