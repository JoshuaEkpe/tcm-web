import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
import './NotFound.css'

export default function NotFound() {
  usePageTitle('Page not found')

  return (
    <section className="page notfound">
      <div className="notfound__text">
        <p className="eyebrow">Error 404</p>
        <h1>This page took a wrong turn at Area 1.</h1>
        <p>
          The link may be old, or the listing was removed by its business. Let’s
          get you back to something good.
        </p>
        <div className="notfound__actions">
          <Link to="/search" className="btn btn--orange">
            Back to the marketplace
          </Link>
          <Link to="/help" className="btn btn--outline">
            Get help
          </Link>
        </div>
      </div>

      <div className="notfound__art" aria-hidden="true">
        <span className="notfound__ring" />
        <span className="notfound__dot" />
        404
      </div>
    </section>
  )
}
