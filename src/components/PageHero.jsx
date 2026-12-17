import { Link } from 'react-router-dom'
import { ArrowRightIcon, PinIcon, SearchIcon, CheckCircleIcon, ShieldOutlineIcon } from './Icons'
import './PageHero.css'

// The big banner at the top of the Products, Services and Verified businesses pages.
// `tone` is "blue" (blue tint over the photo) or "dark" (black tint).
export default function PageHero({ tone = 'blue', photo, eyebrowIcon, eyebrow, title, text, cta, ctaTo, circleIcon, statValue, statLabel, pill }) {
  return (
    <section className={`phero phero--${tone}`}>
      <img src={`/photos/${photo}.jpg`} alt="" className="phero__img" />
      <div className="phero__tint" />
      <div className="phero__grid" aria-hidden="true" />

      <div className="page phero__inner">
        <div className="phero__text">
          <p className="phero__eyebrow">{eyebrowIcon} {eyebrow}</p>
          <h1>{title}</h1>
          <p className="phero__lead">{text}</p>
          <div className="phero__actions">
            <Link to={ctaTo} className="btn btn--orange">
              {cta} <ArrowRightIcon size={16} />
            </Link>
            <span className="phero__place"><PinIcon size={15} /> Abuja, Nigeria</span>
          </div>
        </div>

        <div className="phero__circle" aria-hidden="true">{circleIcon}</div>

        <div className="phero__stat">
          <div className="phero__stat-top">
            <span className="phero__stat-icon"><CheckCircleIcon size={22} /></span>
            <ShieldOutlineIcon size={20} />
          </div>
          <strong>{statValue}</strong>
          <span>{statLabel}</span>
        </div>

        <span className="phero__pill"><SearchIcon size={16} /> {pill}</span>
      </div>
    </section>
  )
}
