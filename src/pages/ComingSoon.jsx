import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
import './NotFound.css'

// Placeholder for pages that are designed but not built yet (sign in, vendor dashboard, ...).
export default function ComingSoon({ title }) {
  usePageTitle(title)

  return (
    <section className="page notfound">
      <div className="notfound__text">
        <p className="eyebrow">In the build</p>
        <h1>{title} is coming soon.</h1>
        <p>
          We’re building this part of The Contour Marketing right now. In the
          meantime, browse what verified businesses in Abuja have listed.
        </p>
        <div className="notfound__actions">
          <Link to="/search" className="btn btn--orange">
            Browse the marketplace
          </Link>
          <Link to="/" className="btn btn--outline">
            Back to home
          </Link>
        </div>
      </div>

      <div className="notfound__art" aria-hidden="true">
        <span className="notfound__ring" />
        <span className="notfound__dot" />
        <span style={{ fontSize: '0.5em', letterSpacing: '-0.04em' }}>Soon</span>
      </div>
    </section>
  )
}
