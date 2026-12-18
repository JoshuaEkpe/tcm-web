import { Link } from 'react-router-dom'
import { LEGAL } from '../data/pages'
import { slugify } from '../utils/slugify'
import { usePageTitle } from '../hooks/usePageTitle'
import './Legal.css'

const TABS = [['terms', '/terms', 'Terms of use'], ['privacy', '/privacy', 'Privacy policy'], ['review-policy', '/review-policy', 'Review policy']]

// One page for Terms, Privacy and Review policy. The `doc` prop picks which text to show.
export default function Legal({ doc }) {
  const page = LEGAL[doc]
  usePageTitle(page.title)

  return (
    <div className="page legal">
      <p className="eyebrow">Legal</p>
      <h1>{page.title}</h1>
      <p className="legal__intro">{page.intro}</p>

      <nav className="legal__tabs" aria-label="Legal pages">
        {TABS.map(([key, to, label]) => (
          <Link key={key} to={to} className={key === doc ? 'is-on' : ''}>{label}</Link>
        ))}
      </nav>

      <div className="legal__layout">
        <aside className="legal__toc">
          <p>On this page</p>
          {page.sections.map(([title], i) => (
            <a key={title} href={`#${slugify(title)}`}>{i + 1}. {title}</a>
          ))}
        </aside>

        <article className="legal__body">
          <p className="legal__draft"><b>Draft for design.</b> Have this text reviewed by a Nigerian lawyer before launch.</p>
          {page.sections.map(([title, text], i) => (
            <section key={title} id={slugify(title)}>
              <h2>{i + 1}. {title}</h2>
              <p>{text}</p>
            </section>
          ))}
          <p className="legal__q">Questions? <Link to="/help">Contact our team</Link>.</p>
        </article>
      </div>
    </div>
  )
}
