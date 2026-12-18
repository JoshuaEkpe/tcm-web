import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageTitle } from '../../hooks/usePageTitle'
import { CheckIcon, ClockIcon } from '../../components/Icons'

export function ApplicationSubmitted() {
  usePageTitle('Application received')
  const steps = [
    { t: 'Application submitted', s: 'Today, 9:41 AM', st: 'done' },
    { t: 'Details & phone check', s: 'In progress. We may call to confirm your business.', st: 'now' },
    { t: 'Location visit (if needed)', s: 'Some categories get a quick visit before approval.', st: 'todo' },
    { t: 'Live with Verified badge', s: 'Your profile and listings appear in search.', st: 'todo' },
  ]
  return (
    <main className="page appsub">
      <div className="appsub__card">
        <span className="appsub__icon"><ClockIcon size={26} /></span>
        <p className="eyebrow">Application received</p>
        <h1>Thanks, Luma. We're reviewing your business.</h1>
        <p className="appsub__lead">Our team usually finishes verification within 2 working days. We'll message you on WhatsApp at 0803 000 1142 when you go live.</p>
        <ol className="appsub__steps">
          {steps.map((x, i) => (
            <li key={x.t}>
              <i className={`is-${x.st}`}>{x.st === 'done' ? <CheckIcon size={14} /> : i + 1}</i>
              <span><b>{x.t}</b><small>{x.s}</small></span>
            </li>
          ))}
        </ol>
        <div className="appsub__wait">
          <span><b>While you wait, add your listings</b><small>Products and services you add now go live the moment you're approved.</small></span>
          <Link to="/vendor/listings/new" className="btn btn--blue">Add a listing</Link>
        </div>
        <div className="appsub__btns">
          <Link to="/vendor" className="btn btn--orange">Go to vendor dashboard</Link>
          <Link to="/pricing" className="btn btn--outline">See Premium plans</Link>
        </div>
      </div>
    </main>
  )
}

export function VendorLive() {
  usePageTitle("You're live")
  const [copied, setCopied] = useState(false)
  return (
    <>
      <section className="live">
        <div>
          <span className="live__tag">✓ Verified</span>
          <h1>You're live, Luma Events &amp; Home!</h1>
          <p>Your profile passed verification and now appears in search across Abuja with the Verified badge.</p>
        </div>
        <div className="live__share">
          <b>Share your profile</b>
          <small>Every customer you send here also discovers the marketplace.</small>
          <p><span>thecontourmarketing.com/luma</span><button type="button" onClick={() => setCopied(true)}>{copied ? 'Copied' : 'Copy'}</button></p>
          <a href="https://wa.me/?text=thecontourmarketing.com/luma">Share to WhatsApp status</a>
        </div>
      </section>
      <h2 style={{ fontSize: 22, margin: '32px 0 16px' }}>Get your first booking faster</h2>
      <div className="dgrid dgrid--3">
        <div className="dpanel"><small className="eyebrow" style={{ color: 'var(--tcm-orange)' }}>01</small><h3>Add 2 more listings</h3><p className="dsub">Businesses with 5+ listings get more enquiries.</p></div>
        <div className="dpanel"><small className="eyebrow" style={{ color: 'var(--tcm-orange)' }}>02</small><h3>Turn on WhatsApp alerts</h3><p className="dsub">Reply to bookings within the hour.</p></div>
        <div className="dpanel dpanel--dark"><small className="eyebrow" style={{ color: 'var(--tcm-orange)' }}>03</small><h3>Go Premium</h3><p className="dsub">Featured badge and priority in search.</p></div>
      </div>
    </>
  )
}

export function VendorChanges() {
  usePageTitle('Changes requested')
  return (
    <section className="changes">
      <span className="dtag dtag--amber">Changes requested</span>
      <h1>Almost there, Luma. A few fixes before you go live.</h1>
      <p>Our team reviewed your application on 10 Dec 2026. Update the items below and resubmit. Re-reviews usually take less than a day.</p>
      <ol>
        <li><i>1</i><span><b>Add a photo of your studio or office</b><small>We need at least one photo that shows where you work.</small></span></li>
        <li><i>2</i><span><b>Confirm your street address</b><small>“Plot 14” didn't match on the map. Add a landmark or the building name.</small></span></li>
      </ol>
      <div className="changes__btns">
        <Link to="/vendor/apply" className="btn btn--orange">Update application →</Link>
        <a href="https://wa.me/2349026125502" className="btn btn--outline">Ask our team on WhatsApp</a>
      </div>
    </section>
  )
}
