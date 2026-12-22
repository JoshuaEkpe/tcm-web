import { listings } from '../data/sampleListings'
import { DEALS, EXTRA_LISTINGS } from '../data/details'

// Today this reads sample data. When the Django API is ready, only this file changes.
export function getListings() {
  return listings
}

// One listing by its slug. Deal-only items (such as the refurbished phone) are searched too.
export function getListing(slug) {
  return listings.find((l) => l.slug === slug) || DEALS.find((l) => l.slug === slug) || EXTRA_LISTINGS.find((l) => l.slug === slug) || null
}

// Words people type, mapped to words that appear in our listings.
// Add to these groups as the catalogue grows. The backend will replace this with real search.
const SYNONYMS = [
  ['clothes', 'clothing', 'fashion', 'wear', 'outfit', 'dress', 'style', 'styling', 'bag', 'tote', 'accessories'],
  ['phone', 'smartphone', 'mobile', 'gadget', 'gadgets', 'electronics', 'headphones', 'audio'],
  ['hair', 'braids', 'salon', 'beauty', 'makeup', 'styling', 'spa'],
  ['food', 'restaurant', 'dining', 'eat', 'meal', 'catering'],
  ['home', 'house', 'cleaning', 'clean', 'chair', 'furniture', 'decor'],
  ['event', 'party', 'wedding', 'hall', 'entertainment'],
]

const stem = (w) => w.replace(/(ing|es|s)$/, '')

function wordsFor(term) {
  const t = stem(term)
  const out = new Set([term, t])
  SYNONYMS.forEach((group) => {
    if (group.some((g) => stem(g) === t)) group.forEach((g) => out.add(g))
  })
  return [...out]
}

// Score one listing against a typed query. 0 means no match.
export function searchScore(listing, q) {
  const text = `${listing.title} ${listing.business} ${listing.category} ${listing.area} ${listing.type}`.toLowerCase()
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean)
  let score = 0
  for (const term of terms) {
    if (text.includes(term)) score += 3
    else if (wordsFor(term).some((w) => text.includes(w))) score += 1
  }
  return score
}
