import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import NotFound from './NotFound'
import { StarIcon, PlusIcon, CheckCircleIcon, ArrowRightIcon } from '../components/Icons'
import { getListing } from '../api/listings'
import { usePageTitle } from '../hooks/usePageTitle'
import './WriteReview.css'

const LABELS = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent']
const STOOD_OUT = ['On time', 'Tidy work', 'Good value', 'Friendly team', 'Easy to reach']

export default function WriteReview() {
  const { slug } = useParams()
  const listing = getListing(slug)
  usePageTitle(listing ? `Review ${listing.title}` : 'Write a review')

  const [rating, setRating] = useState(5)
  const [tags, setTags] = useState(['On time', 'Tidy work'])
  const [text, setText] = useState('')
  const [photos, setPhotos] = useState([])
  const [done, setDone] = useState(false)

  if (!listing) return <NotFound />

  const toggle = (tag) => setTags(tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag])
  const addPhotos = (e) => {
    const added = Array.from(e.target.files).slice(0, 4 - photos.length).map((f) => URL.createObjectURL(f))
    setPhotos([...photos, ...added])
  }

  if (done) {
    return (
      <main className="review page">
        <div className="review__card review__card--center">
          <span className="review__check"><CheckCircleIcon size={40} /></span>
          <p className="review__eyebrow">Thank you</p>
          <h1>Your review is posted.</h1>
          <p className="review__sub">It helps other buyers in Abuja choose with confidence.</p>
          <Link to={`/listing/${listing.slug}`} className="btn btn--orange">Back to the listing <ArrowRightIcon size={16} /></Link>
        </div>
      </main>
    )
  }

  return (
    <main className="review page">
      <form className="review__card" onSubmit={(e) => { e.preventDefault(); setDone(true) }}>
        <p className="review__eyebrow">Verified booking · TCM-23544</p>
        <h1>How was your {listing.title}?</h1>
        <p className="review__sub">Your honest review helps other buyers in Abuja choose with confidence.</p>

        <div className="review__biz">
          <img src={`/photos/${listing.photo}.jpg`} alt="" />
          <div><b>{listing.business}</b><span>Completed 28 Nov 2026 · {listing.area}</span></div>
        </div>

        <fieldset>
          <legend>Your rating</legend>
          <div className="review__stars">
            {[1, 2, 3, 4, 5].map((n) => (
              <button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n} star${n > 1 ? 's' : ''}`} className={n <= rating ? 'is-on' : ''}>
                <StarIcon size={30} />
              </button>
            ))}
            <b>{LABELS[rating]}</b>
          </div>
        </fieldset>

        <fieldset>
          <legend>What stood out? <small>(optional)</small></legend>
          <div className="review__tags">
            {STOOD_OUT.map((tag) => (
              <button type="button" key={tag} aria-pressed={tags.includes(tag)} onClick={() => toggle(tag)}>{tag}</button>
            ))}
          </div>
        </fieldset>

        <label className="review__field">Your review
          <textarea rows={5} value={text} onChange={(e) => setText(e.target.value)} placeholder="Tell other buyers what it was like." required />
        </label>

        <fieldset>
          <legend>Add photos <small>(optional, up to 4)</small></legend>
          <div className="review__photos">
            {photos.map((url) => <img key={url} src={url} alt="" />)}
            {photos.length < 4 && (
              <label className="review__add"><input type="file" accept="image/*" multiple onChange={addPhotos} /><PlusIcon size={18} />Add</label>
            )}
          </div>
        </fieldset>

        <button type="submit" className="btn btn--orange review__post">Post review</button>
        <p className="review__small">Reviews are public under your first name and last initial.</p>
      </form>
    </main>
  )
}
