import { useSearchParams } from 'react-router-dom'
import ListingCard from '../components/ListingCard'
import { FilterIcon, SearchIcon } from '../components/Icons'
import { getListings, searchScore } from '../api/listings'
import { CATEGORIES } from '../data/sampleListings'
import { usePageTitle } from '../hooks/usePageTitle'
import './Search.css'

const TYPES = [
  ['', 'All listings'],
  ['product', 'Products'],
  ['service', 'Services'],
]

// Does one listing pass every filter that is switched on?
function matches(listing, f) {
  if (f.q && searchScore(listing, f.q) === 0) return false
  if (f.type && listing.type !== f.type) return false
  if (f.category && listing.category !== f.category) return false
  if (f.verified && !listing.verified) return false
  if (f.deals && !listing.oldPrice) return false
  return true
}

export default function Browse() {
  usePageTitle('Browse all')

  // Every filter lives in the web address, e.g. /search?type=service&category=Beauty%20%26%20Salons
  // so a search can be shared as a link and survives a refresh.
  const [params, setParams] = useSearchParams()
  const filters = {
    q: params.get('q') || '',
    type: params.get('type') || '',
    category: params.get('category') || '',
    verified: params.get('verified') === '1',
    deals: params.get('deals') === '1',
  }

  // Change one filter. Passing '' removes it.
  function setFilter(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const results = getListings().filter((l) => matches(l, filters))
  // Best matches first when the person typed something
  if (filters.q) results.sort((a, b) => searchScore(b, filters.q) - searchScore(a, filters.q))

  return (
    <div className="page browse">
      <header className="browse__head">
        <div>
          <p className="eyebrow">The Abuja marketplace</p>
          <h1>Find something good.</h1>
          <p className="browse__lead">
            Products and services from vetted local businesses, with clear pricing and direct contact.
          </p>
        </div>
        <label className="browse__search">
          <SearchIcon size={18} />
          <span className="sr-only">Search products, services or vendors</span>
          <input
            type="search"
            autoComplete="off"
            placeholder="Search products, services or vendors"
            value={filters.q}
            onChange={(e) => setFilter('q', e.target.value)}
          />
        </label>
      </header>

      <div className="browse__layout">
        <aside className="filters" aria-label="Filters">
          <h2><FilterIcon size={18} /> Filter listings</h2>

          <div className="type-list">
            {TYPES.map(([value, label]) => (
              <button
                key={label}
                className={`type-btn${filters.type === value ? ' type-btn--on' : ''}`}
                onClick={() => setFilter('type', value)}
              >
                {label}
              </button>
            ))}
          </div>

          <h3>Category</h3>
          <ul className="cat-list">
            <li>
              <button className={!filters.category ? 'is-on' : ''} onClick={() => setFilter('category', '')}>
                All categories
              </button>
            </li>
            {CATEGORIES.map((name) => (
              <li key={name}>
                <button className={filters.category === name ? 'is-on' : ''} onClick={() => setFilter('category', name)}>
                  {name}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <section className="results">
          <p className="results__count"><b>{results.length}</b> trusted {results.length === 1 ? 'listing' : 'listings'}</p>

          {results.length === 0 ? (
            <div className="empty">
              <h2>No matches yet</h2>
              <p>Try a different word, or browse everything we have listed in Abuja.</p>
              <button className="btn btn--orange" onClick={() => setParams({})}>Clear all filters</button>
            </div>
          ) : (
            <div className="results__grid">
              {results.map((listing) => <ListingCard key={listing.id} listing={listing} />)}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
