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
