import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../components/Icons'
import { usePageTitle } from '../hooks/usePageTitle'
import './HowItWorks.css'

const BUYER_STEPS = [
  { n: '01', title: 'Search', text: 'Look for a salon, a mechanic, a phone or anything you need in Abuja.' },
  { n: '02', title: 'Compare', text: 'Check profiles, photos, prices and real reviews side by side.' },
  { n: '03', title: 'Connect or book', text: 'Tap WhatsApp or call, or book the product or service directly. No middlemen.' },
]

const BUSINESS_STEPS = [
  { n: '01', title: 'Register', text: 'Add your business name, category, location and contact details.' },
  { n: '02', title: 'Upload', text: 'Add photos of your shop, products or past work and list what you sell.' },
  { n: '03', title: 'Get verified', text: 'Our team reviews your details. Once approved you go live with a Verified badge.' },
  { n: '04', title: 'Get found', text: 'Buyers find your profile, read your reviews and book or contact you directly.' },
]

const DIFFERENT = [
  { versus: 'vs Jiji & Jumia', problem: 'Product marketplaces with no per-business reviews or verification.', answer: 'Verified local businesses with real profiles and reviews.' },
  { versus: 'vs Fiverr & Upwork', problem: 'Global freelancer platforms, complex and not built for Abuja.', answer: 'Local, simple and built for everyday Nigerian buyers.' },
  { versus: 'vs Google Maps & Instagram', problem: 'No structured reviews and no easy contact or booking flow.', answer: 'Purpose-built for discovery, with trust signals built in.' },
  { versus: 'vs WhatsApp groups', problem: 'No search, no reviews, and information disappears in days.', answer: 'Permanent, searchable and structured.' },
]

export default function HowItWorks() {
  usePageTitle('How it works')

  return (
    <>
      {/* ---------- Hero with a photo behind the text ---------- */}
      <section className="about-hero">
        <div className="page">
          <p className="about-hero__eyebrow">About The Contour Marketing</p>
          <h1>
            Connect.
            <br />
            Trust.
            <br />
            Convenience.
          </h1>
          <p className="about-hero__lead">
            Finding a reliable business in Abuja shouldn’t mean asking around on
            WhatsApp. We list verified local businesses with clear prices, real
            reviews and one-tap contact.
          </p>
        </div>
      </section>

      {/* ---------- Two panels: buyers and businesses ---------- */}
      <section className="page panels">
        <div className="panel panel--light">
          <p className="eyebrow">For buyers</p>
          <h2>Find it in under two minutes</h2>
          <ol>
            {BUYER_STEPS.map((step) => (
              <li key={step.n}>
                <span className="num num--blue">{step.n}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link to="/search" className="btn btn--orange">
            Start browsing <ArrowRightIcon size={18} />
          </Link>
        </div>

        <div className="panel panel--dark">
          <p className="eyebrow eyebrow--orange">For businesses</p>
          <h2>Get found by buyers already looking</h2>
          <ol>
            {BUSINESS_STEPS.map((step) => (
              <li key={step.n}>
                <span className="num num--orange">{step.n}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link to="/vendor/apply" className="btn btn--white">
            List your business free <ArrowRightIcon size={18} />
          </Link>
        </div>
      </section>

      {/* ---------- Why we're different ---------- */}
      <section className="page different">
        <p className="eyebrow">Why we’re different</p>
        <h2>Narrow and deep, where others go broad and shallow</h2>
        <div className="different__grid">
          {DIFFERENT.map((item) => (
            <article key={item.versus}>
              <p className="different__versus">{item.versus}</p>
              <p className="different__problem">{item.problem}</p>
              <p className="different__answer">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Call to action ---------- */}
      <section className="page">
        <div className="about-cta">
          <div>
            <h2>Every listing brings buyers to every other listing.</h2>
            <p>
              When a salon shares its profile, its customers discover the mechanic,
              the caterer and the gadget store too.
            </p>
          </div>
          <Link to="/vendor/apply" className="btn btn--orange">
            Get your business listed <ArrowRightIcon size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
