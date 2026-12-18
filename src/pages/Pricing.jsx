import { Link } from 'react-router-dom'
import { CheckIcon } from '../components/Icons'
import { PLANS, COMPARE, PRICING_FAQS } from '../data/pages'
import { usePageTitle } from '../hooks/usePageTitle'
import './Pricing.css'

export default function Pricing() {
  usePageTitle('Plans & pricing')

  return (
    <>
      <section className="price-hero">
        <div className="page">
          <p className="price-hero__eyebrow">For Abuja business owners</p>
          <h1>Start free. Grow when you’re ready.</h1>
          <p className="price-hero__text">Every verified business gets a free listing. Premium plans add featured placement, priority in search and an analytics dashboard.</p>
        </div>
      </section>

      <div className="page price">
        <div className="plans">
          {PLANS.map((p) => (
            <article key={p.name} className={`plan plan--${p.tone}`}>
              <div className="plan__top">
                <h2>{p.name}</h2>
                {p.badge && <span>{p.badge}</span>}
              </div>
              <p className="plan__price"><b>{p.price}</b> {p.per}</p>
              <p className="plan__text">{p.text}</p>
              <ul>
                {p.features.map((f) => <li key={f}><CheckIcon size={16} /> {f}</li>)}
              </ul>
              <Link to={p.to} className={`btn ${p.tone === 'dark' ? 'btn--orange' : p.ghost ? 'btn--ghost' : 'btn--dark'}`}>{p.cta}</Link>
            </article>
          ))}
        </div>

        <section className="compare">
          <p className="eyebrow">Compare plans</p>
          <h2>What’s in each plan</h2>
          <div className="compare__table" role="table">
            <div className="compare__row compare__row--head" role="row">
              <span>Feature</span><span>Free</span><span className="is-premium">Premium</span><span>Premium Plus</span>
            </div>
            {COMPARE.map(([feature, a, b, c]) => (
              <div className="compare__row" role="row" key={feature}>
                <span>{feature}</span>
                <span className={a.length > 1 ? 'bold' : ''}>{a}</span>
                <span className={`is-premium${b.length > 1 ? ' bold' : ''}`}>{b}</span>
                <span className={c.length > 1 ? 'bold' : ''}>{c}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="pfaq">
          {PRICING_FAQS.map(([q, a]) => (
            <div key={q}><h3>{q}</h3><p>{a}</p></div>
          ))}
        </div>
      </div>
    </>
  )
}
