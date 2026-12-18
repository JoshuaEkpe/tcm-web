import { useState } from 'react'
import { SearchIcon, CalendarIcon, StoreIcon, ShieldOutlineIcon, UserIcon, ChatIcon } from '../components/Icons'
import { HELP_TOPICS, FAQS } from '../data/pages'
import { usePageTitle } from '../hooks/usePageTitle'
import './Help.css'

const ICONS = { calendar: CalendarIcon, store: StoreIcon, shield: ShieldOutlineIcon, user: UserIcon }

export default function Help() {
  usePageTitle('Help centre')
  const [open, setOpen] = useState(0)
  const [query, setQuery] = useState('')
  const [sent, setSent] = useState(false)

  const faqs = FAQS.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(query.trim().toLowerCase()))

  function send(e) {
    e.preventDefault()
    setSent(true) // Messages are sent to the team once the backend is connected.
  }

  return (
    <>
      <section className="help-hero">
        <div className="page">
          <p className="help-hero__eyebrow">Help centre</p>
          <h1>How can we help?</h1>
          <form className="help-search" onSubmit={(e) => { e.preventDefault(); document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' }) }}>
            <SearchIcon size={18} />
            <input value={query} onChange={(e) => { setQuery(e.target.value); setOpen(-1) }} placeholder="Search e.g. cancel a booking, get verified" aria-label="Search help" />
            <button type="submit" className="btn btn--orange">Search</button>
          </form>
        </div>
      </section>

      <div className="page help">
        <div className="topics">
          {HELP_TOPICS.map(({ title, text, icon }) => {
            const Icon = ICONS[icon]
            return (
              <button key={title} className="topic" onClick={() => { setQuery(''); document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' }) }}>
                <span><Icon size={18} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </button>
            )
          })}
        </div>

        <section id="faq" className="faq">
          <p className="eyebrow">Frequently asked</p>
          <h2>Common questions</h2>
          <div className="faq__list">
            {faqs.length === 0 && <p className="faq__empty">No answers match “{query}”. Send us a message below and we’ll help.</p>}
            {faqs.map((f, i) => (
              <div key={f.q} className={`faq__item${open === i ? ' is-open' : ''}`}>
                <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  {f.q}<span aria-hidden="true">{open === i ? '−' : '+'}</span>
                </button>
                {open === i && <p>{f.a}</p>}
              </div>
            ))}
          </div>
        </section>

        <div className="contact">
          <aside className="contact__person">
            <p className="contact__eyebrow">Still stuck?</p>
            <h2>Talk to a real person</h2>
            <p>Our Abuja team replies Monday to Saturday, 8am to 8pm.</p>
            <a className="btn btn--orange" href="https://wa.me/2349026125502" target="_blank" rel="noreferrer"><ChatIcon size={16} /> Chat on WhatsApp</a>
            <a className="btn btn--outline-light" href="mailto:hello@thecontourmarketing.com">hello@thecontourmarketing.com</a>
          </aside>

          <form className="contact__form" onSubmit={send}>
            <h2>Send us a message</h2>
            <div className="contact__two">
              <label>Name<input required /></label>
              <label>Email<input type="email" required /></label>
            </div>
            <label>Topic
              <select>
                <option>A booking</option><option>My business listing</option><option>Verification</option><option>My account</option><option>Something else</option>
              </select>
            </label>
            <label>Message<textarea rows={4} required /></label>
            <button type="submit" className="btn btn--orange">Send message</button>
            {sent && <p className="contact__note" role="status">Thanks, your message is noted. Messages reach our team once the backend is connected.</p>}
          </form>
        </div>
      </div>
    </>
  )
}
