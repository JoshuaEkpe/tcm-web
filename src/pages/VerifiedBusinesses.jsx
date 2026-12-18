import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { ArrowRightIcon, ArrowUpRightIcon, PinIcon, StarIcon, VerifiedIcon, ShieldOutlineIcon, CheckCircleIcon, BuildingIcon, FileCheckIcon, UserCheckIcon } from '../components/Icons'
import { VENDORS } from '../data/sampleListings'
import { slugify } from '../utils/slugify'
import { usePageTitle } from '../hooks/usePageTitle'
import './VerifiedBusinesses.css'

const SIGNALS = [
  { n: '01', Icon: FileCheckIcon, title: 'Profile reviewed', text: 'Business details are checked before approval.' },
  { n: '02', Icon: UserCheckIcon, title: 'Real contact details', text: 'Connect directly by phone or WhatsApp.' },
  { n: '03', Icon: ShieldOutlineIcon, title: 'Visible trust signals', text: 'Verification badges make trusted profiles easy to spot.' },
]

export default function VerifiedBusinesses() {
  usePageTitle('Verified businesses')

  return (
    <>
      <PageHero
        tone="blue"
        photo="salon"
        eyebrowIcon={<BuildingIcon size={15} />}
        eyebrow="Trust starts here"
        title={<>Abuja businesses, checked and trusted.</>}
        text="Explore local businesses with clear profiles, real contact details and verification signals that help you choose confidently."
        cta="Browse directory"
        ctaTo="/search?verified=1"
        circleIcon={<BuildingIcon />}
        statValue={`${VENDORS.length}+`}
        statLabel="verified businesses"
        pill="Verified for trust"
      />

      <section className="signals" aria-label="How we verify">
        {SIGNALS.map(({ n, Icon, title, text }) => (
          <div key={n}>
            <span className="signals__n">{n}</span>
            <span className="signals__icon"><Icon size={22} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </section>

      <section className="dir">
        <div className="page">
          <div className="dir__head">
            <div>
              <p className="dir__eyebrow"><CheckCircleIcon size={15} /> Business directory</p>
              <h2>Meet verified businesses</h2>
              <p className="dir__sub">Browse trusted businesses serving customers across Abuja.</p>
            </div>
            <Link to="/vendor/apply" className="btn btn--dark">
              Get your business listed <ArrowRightIcon size={16} />
            </Link>
          </div>

          <div className="dir__grid">
            {VENDORS.map((v) => (
              <Link key={v.name} to={`/business/${slugify(v.name)}`} className="vbiz">
                <div className="vbiz__cover">
                  <img src={`/photos/${v.photo}.jpg`} alt="" />
                  <span className="vbiz__badge"><ShieldOutlineIcon size={14} /> Verified</span>
                </div>
                <img src={`/photos/${v.photo}.jpg`} alt="" className="vbiz__logo" />
                <div className="vbiz__body">
                  <ArrowUpRightIcon size={16} />
                  <h3>{v.name} <VerifiedIcon size={16} /></h3>
                  <p className="vbiz__cat">{v.category}</p>
                  <p className="vbiz__about">{v.about}</p>
                  <div className="vbiz__meta">
                    <span><StarIcon size={14} /> {v.rating.toFixed(1)} rating</span>
                    <span><PinIcon size={14} /> {v.area}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="owners">
        <div className="page">
          <div>
            <p className="owners__eyebrow">For Abuja business owners</p>
            <h2>Build trust before the first call.</h2>
          </div>
          <Link to="/vendor/apply" className="btn btn--orange">
            Create your profile <ArrowRightIcon size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
