import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import ListingCard from '../components/ListingCard'
import { ArrowRightIcon, SparkleIcon, HeadphonesIcon, CheckCircleIcon, CalendarCheckIcon, ShieldOutlineIcon } from '../components/Icons'
import { getListings } from '../api/listings'
import { SERVICE_CATEGORIES } from '../data/sampleListings'
import { slugify } from '../utils/slugify'
import { usePageTitle } from '../hooks/usePageTitle'
import './Services.css'

const PERKS = [
  { Icon: CheckCircleIcon, title: 'Verified providers', text: 'Know who you are hiring.' },
  { Icon: CalendarCheckIcon, title: 'Direct booking', text: 'Call or WhatsApp in one tap.' },
  { Icon: ShieldOutlineIcon, title: 'Trusted reviews', text: 'Choose with more confidence.' },
]

export default function Services() {
  usePageTitle('Services')

  // The five services shown in Daniel's design
  const services = ['weekend-dining-experience', 'protective-styling-appointment', 'deep-home-refresh', 'signature-event-styling', 'personal-styling-session']
    .map((slug) => getListings().find((l) => l.slug === slug))

  return (
    <>
      <PageHero
        tone="dark"
        photo="salon"
        eyebrowIcon={<HeadphonesIcon size={15} />}
        eyebrow="Skilled help, close to home"
        title={<>Find the right expert for the job.</>}
        text="From beauty and events to home care and creative support, connect directly with trusted Abuja professionals."
        cta="Explore services"
        ctaTo="/search?type=service"
        circleIcon={<HeadphonesIcon />}
        statValue={`${services.length}+`}
        statLabel="local services"
        pill="Help is close by"
      />

      <section className="perks" aria-label="Why book here">
        {PERKS.map(({ Icon, title, text }) => (
          <div key={title}>
            <span className="perks__icon"><Icon size={22} /></span>
            <p><strong>{title}</strong><span>{text}</span></p>
          </div>
        ))}
      </section>

      <section className="svc-cats">
        <div className="page svc-cats__inner">
          <div className="svc-cats__head">
            <p className="svc-cats__eyebrow">Service categories</p>
            <h2>What can we help with?</h2>
          </div>
          <div className="svc-grid">
            {SERVICE_CATEGORIES.map((c) => (
              <Link key={c.name} to={`/category/${slugify(c.name)}`} className="svc">
                <SparkleIcon size={20} />
                <h3>{c.label || c.name}</h3>
                <p>{c.text}</p>
                <ArrowRightIcon size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-pop">
        <div className="page">
          <div className="svc-pop__head">
            <div>
              <p className="svc-cats__eyebrow">Available now</p>
              <h2>Popular services</h2>
            </div>
            <span>{services.length} trusted listings</span>
          </div>
          <div className="svc-pop__grid">
            {services.map((l) => <ListingCard key={l.id} listing={l} />)}
          </div>
        </div>
      </section>
    </>
  )
}
