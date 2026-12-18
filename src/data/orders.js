// Sample orders and bookings for the buyer screens. The real API will replace this file.
export const DEFAULT_PRODUCT = 'nova-x5-5g-smartphone'

export const PICKUP = { place: 'Garki Area 11, Abuja', date: 'Fri, 11 Dec 2026' }

export const ORDERS = {
  'TCM-24817': {
    ref: 'TCM-24817', slug: 'nova-x5-5g-smartphone', title: 'Nova X5 5G Smartphone', business: 'Orbit Gadgets',
    photo: 'phone', amount: 329000, area: 'Garki', collected: 'Fri, 11 Dec', whatsapp: '09026125502',
    steps: [
      { t: 'Paid', s: 'Wed, 9 Dec · held safely', done: true },
      { t: 'Vendor confirmed', s: 'Wed, 9 Dec', done: true },
      { t: 'Collected', s: 'Fri, 11 Dec', done: true },
      { t: 'Payment released', s: 'Waiting for you', done: false },
    ],
  },
  'TCM-24811': {
    ref: 'TCM-24811', slug: 'pulse-pro-wireless-headphones', title: 'Pulse Pro Wireless Headphones', business: 'Orbit Gadgets',
    photo: 'headphones', amount: 89000, area: 'Garki', collected: 'Thu, 10 Dec', whatsapp: '09026125502', hoursLeft: 40,
  },
}

export const BOOKINGS = {
  'TCM-24790': {
    ref: 'TCM-24790', slug: 'protective-styling-appointment', title: 'Protective Styling Appointment', business: 'Naya Beauty Studio',
    photo: 'salon', rating: 4.8, option: 'Knotless braids', optionText: 'Mid-back length · about 4 hours', amount: 32000,
    when: 'Thu, 10 Dec · 12:00 PM', pay: 'Pay at the studio', address: '12 Aguiyi Ironsi St, Maitama',
    note: 'Colour 1B, no curls at the ends', requested: 'Tue, 8 Dec', appointment: 'Thu, 10 Dec', cancelBy: 'Thu, 10 Dec at 12:00 AM',
    whatsapp: '09026125502',
  },
}

export const DISPUTE_REASONS = ['It never arrived', "It's not as described", "It's faulty or damaged", 'I got the wrong item', 'Something else']
export const DISPUTE_FIXES = ['Full refund', 'Replacement', 'Partial refund']
