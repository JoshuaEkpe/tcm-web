import { Link } from 'react-router-dom'
import { PinIcon, AtIcon, InstagramIcon, ArrowUpRightIcon } from './Icons'
import BackendStatus from './BackendStatus'
import './Footer.css'

const EXPLORE = [
  { label: 'Marketplace', to: '/search' },
  { label: 'Services', to: '/services' },
  { label: 'Products', to: '/products' },
  { label: 'Verified businesses', to: '/verified-businesses' },
  { label: 'Today’s deals', to: '/deals' },
  { label: 'Help centre', to: '/help' },
]

const FOR_BUSINESS = [
  { label: 'Create account', to: '/sign-up' },
  { label: 'Vendor dashboard', to: '/vendor' },
  { label: 'Plans & pricing', to: '/pricing' },
  { label: 'Admin portal', to: '/admin' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <img src="/logo-white.png" alt="The Contour Marketing" />
          <p>
            Abuja’s trusted marketplace for discovering verified local products,
            services and businesses.
          </p>
          <span className="site-footer__place">
            <PinIcon size={15} /> Abuja, Nigeria
          </span>
        </div>

        <nav aria-label="Explore">
          <h2>Explore</h2>
          <ul>
            {EXPLORE.map((link) => (
              <li key={link.label}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="For business">
          <h2>For business</h2>
          <ul>
            {FOR_BUSINESS.map((link) => (
              <li key={link.label}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2>Connect</h2>
          <div className="site-footer__social">
            <a href="mailto:hello@thecontourmarketing.com" aria-label="Email us">
              <AtIcon size={18} />
            </a>
            <a href="https://instagram.com" aria-label="Instagram">
              <InstagramIcon size={18} />
            </a>
            <a href="https://instagram.com" aria-label="Visit our site">
              <ArrowUpRightIcon size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <span>© 2026 The Contour Marketing. Connect. Trust. Convenience.</span>
        <Link to="/terms">Terms</Link>
        <Link to="/privacy">Privacy</Link>
        <BackendStatus />
      </div>
    </footer>
  )
}
