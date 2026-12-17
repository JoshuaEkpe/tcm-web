import { listings } from '../data/sampleListings'

// For now this returns the sample data. Later this becomes
// fetch(`${API_URL}/listings/`) and no page has to change.
export function getListings() {
  return listings
}
