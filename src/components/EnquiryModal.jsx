import { useEffect, useState } from 'react'
import { XIcon, CheckCircleIcon } from './Icons'
import { formatPrice } from '../utils/formatPrice'
import './EnquiryModal.css'

const QUICK = [
  ['Is it available?', 'Hi, is this still available?'],
  ['Do you deliver?', 'Hi, do you deliver to my area, and how much is delivery?'],
  ['Best price?', 'Hi, what is your best price for this?'],
]

// The "Send an enquiry" pop-up on a listing page.
export default function EnquiryModal({ listing, onClose }) {
  const [quick, setQuick] = useState(0)
  const [message, setMessage] = useState(QUICK[0][1])
  const [sent, setSent] = useState(false)

  // Escape closes the pop-up.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="modal" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal__card" role="dialog" aria-modal="true" aria-labelledby="enq-title">
        <button className="modal__close" onClick={onClose} aria-label="Close"><XIcon size={16} /></button>

        {sent ? (
          <div className="modal__done">
            <CheckCircleIcon size={40} />
            <h2>Enquiry sent</h2>
            <p>{listing.business} will reply on WhatsApp. Real sending arrives with the backend.</p>
            <button className="btn btn--orange" onClick={onClose}>Done</button>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
            <p className="modal__eyebrow">Ask the vendor</p>
            <h2 id="enq-title">Send an enquiry to {listing.business}</h2>

            <div className="modal__item">
              <img src={`/photos/${listing.photo}.jpg`} alt="" />
              <div><b>{listing.title}</b><span>{formatPrice(listing.price)} · {listing.area}</span></div>
            </div>

            <fieldset>
              <legend>Quick questions</legend>
              <div className="modal__chips">
                {QUICK.map(([label, text], i) => (
                  <button type="button" key={label} aria-pressed={quick === i} onClick={() => { setQuick(i); setMessage(text) }}>{label}</button>
                ))}
              </div>
            </fieldset>

            <label>Message<textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} required /></label>
            <div className="modal__two">
              <label>Your name<input required placeholder="e.g. Fatima Y." /></label>
              <label>WhatsApp number<input type="tel" required placeholder="080 0000 0000" /></label>
            </div>
            <button type="submit" className="btn btn--orange modal__send">Send enquiry</button>
            <p className="modal__small">The vendor sees your name and number so they can reply.</p>
          </form>
        )}
      </div>
    </div>
  )
}
