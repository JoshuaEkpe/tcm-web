import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { OFFER_TO_TYPE } from '../data/vendorTypes'
import { ArrowRightIcon, CheckCircleIcon } from '../components/Icons'
import { CATEGORIES, AREAS } from '../data/sampleListings'
import { usePageTitle } from '../hooks/usePageTitle'
import './RegisterBusiness.css'

const STEPS = [
  ['Business details', 'Name, category & description'],
  ['Location & contact', 'Address, phone & hours'],
  ['Photos', 'Shop, products or past work'],
  ['Review & submit', 'Check and send for approval'],
]
const MAX_DESCRIPTION = 300

export default function RegisterBusiness() {
  usePageTitle('List your business')

  const [step, setStep] = useState(1)
  const { markApplied } = useAuth()
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({
    name: '', category: CATEGORIES[0], offer: 'Services', description: '',
    address: '', area: AREAS[0], phone: '', whatsapp: '', hours: '',
  })
  const [photos, setPhotos] = useState([]) // [{ name, url }]

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  function next(e) {
    e.preventDefault()
    if (step < 4) {
      setStep(step + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      markApplied({ offer: OFFER_TO_TYPE[form.offer], bizName: form.name.trim() || undefined, category: form.category })
      setDone(true) // The real submit arrives with the backend application endpoint.
    }
  }

  function addPhotos(e) {
    const added = Array.from(e.target.files).slice(0, 6 - photos.length).map((file) => ({ name: file.name, url: URL.createObjectURL(file) }))
    setPhotos([...photos, ...added])
  }

  if (done) {
    return (
      <main className="reg reg--done page">
        <div className="reg__card reg__card--center">
          <span className="reg__check"><CheckCircleIcon size={36} /></span>
          <p className="reg__eyebrow">Application submitted</p>
          <h1>Thanks, {form.name || 'your business'} is in review.</h1>
          <p className="reg__sub">Our team reviews every application, usually within 2 working days. We’ll contact you on {form.phone || 'your phone'} once it is approved.</p>
          <Link to="/vendor" className="btn btn--orange">Go to my dashboard <ArrowRightIcon size={16} /></Link>
        </div>
      </main>
    )
  }

  return (
    <main className="reg page">
      <aside className="reg__side">
        <p className="reg__tag">List your business · Free</p>
        <h2>Get discovered across Abuja</h2>
        <ol>
          {STEPS.map(([title, text], i) => (
            <li key={title} className={i + 1 === step ? 'is-on' : i + 1 < step ? 'is-done' : ''}>
              <span>{i + 1 < step ? '✓' : i + 1}</span>
              <div><b>{title}</b><small>{text}</small></div>
            </li>
          ))}
        </ol>
        <p className="reg__help">Our team reviews every application, usually within 2 working days. Need help? WhatsApp us and we’ll set up your profile with you.</p>
      </aside>

      <form className="reg__card" onSubmit={next}>
        <p className="reg__eyebrow">Step {step} of 4</p>

        {step === 1 && (
          <>
            <h1>Tell us about your business</h1>
            <p className="reg__sub">This is what buyers see first on your profile.</p>
            <label>Business name<input value={form.name} onChange={set('name')} required /></label>
            <label>Category
              <select value={form.category} onChange={(e) => {
                const category = e.target.value
                const teaching = category === 'Education & Tutoring'
                setForm({ ...form, category, offer: teaching ? 'Teaching' : form.offer === 'Teaching' ? 'Services' : form.offer })
              }}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            {form.offer === 'Teaching' ? (
              <p className="reg__sub" style={{ margin: 0 }}>You teach lessons, so you will get the teacher dashboard: sessions, students and availability.</p>
            ) : (
              <fieldset>
                <legend>What do you offer?</legend>
                <div className="reg__toggle">
                  {['Products', 'Services', 'Both'].map((o) => (
                    <button type="button" key={o} aria-pressed={form.offer === o} onClick={() => setForm({ ...form, offer: o })}>{o}</button>
                  ))}
                </div>
              </fieldset>
            )}
            <label>Short description
              <textarea rows={4} maxLength={MAX_DESCRIPTION} value={form.description} onChange={set('description')} required />
              <small>{form.description.length} / {MAX_DESCRIPTION} characters</small>
            </label>
          </>
        )}

        {step === 2 && (
          <>
            <h1>Where can buyers find you?</h1>
            <p className="reg__sub">Real contact details help buyers trust you.</p>
            <label>Street address<input value={form.address} onChange={set('address')} required /></label>
            <label>Area
              <select value={form.area} onChange={set('area')}>
                {AREAS.map((a) => <option key={a}>{a}</option>)}
              </select>
            </label>
            <div className="reg__two">
              <label>Phone number<input type="tel" value={form.phone} onChange={set('phone')} required /></label>
              <label>WhatsApp (optional)<input type="tel" value={form.whatsapp} onChange={set('whatsapp')} /></label>
            </div>
            <label>Opening hours<input placeholder="e.g. Mon – Sat, 9am – 7pm" value={form.hours} onChange={set('hours')} /></label>
          </>
        )}

        {step === 3 && (
          <>
            <h1>Show your business</h1>
            <p className="reg__sub">Add up to 6 photos of your shop, products or past work.</p>
            <label className="reg__drop">
              <input type="file" accept="image/*" multiple onChange={addPhotos} />
              <b>Choose photos</b>
              <small>JPG or PNG, up to 5MB each</small>
            </label>
            {photos.length > 0 && (
              <div className="reg__photos">
                {photos.map((p) => <img key={p.url} src={p.url} alt={p.name} />)}
              </div>
            )}
          </>
        )}

        {step === 4 && (
          <>
            <h1>Review and submit</h1>
            <p className="reg__sub">Check your details. You can go back to change anything.</p>
            <dl className="reg__review">
              <dt>Business</dt><dd>{form.name}</dd>
              <dt>Category</dt><dd>{form.category} · {form.offer}</dd>
              <dt>Description</dt><dd>{form.description}</dd>
              <dt>Address</dt><dd>{form.address}, {form.area}</dd>
              <dt>Phone</dt><dd>{form.phone}</dd>
              <dt>Hours</dt><dd>{form.hours || 'Not set'}</dd>
              <dt>Photos</dt><dd>{photos.length} added</dd>
            </dl>
            <label className="reg__terms"><input type="checkbox" required /> I agree to the <Link to="/terms">Terms</Link> and confirm these details are true.</label>
          </>
        )}

        <div className="reg__actions">
          {step > 1 ? <button type="button" className="reg__back" onClick={() => setStep(step - 1)}>Back</button> : <span />}
          <button type="submit" className="btn btn--orange">{step === 4 ? 'Submit for approval' : 'Continue'} <ArrowRightIcon size={16} /></button>
        </div>
      </form>
    </main>
  )
}
