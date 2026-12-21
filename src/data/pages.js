// SAMPLE DATA ONLY. Content for the category, help, legal, pricing and booking pages.

// ---------- Category pages ----------
export const CATEGORY_INFO = {
  'Beauty & Salons': {
    photo: 'salon',
    lead: 'Trusted hair salons, barbers, spas and makeup artists across Abuja, with real prices and verified reviews.',
    subs: [['Hair salons', 5], ['Barbershops', 3], ['Makeup artists', 2], ['Spa & wellness', 1], ['Nail studios', 1]],
    count: 12, range: '₦5k – ₦60k', rating: '4.7',
    topRated: [
      { name: 'Naya Beauty Studio', line: 'Hair salon · Maitama', rating: 4.8, from: 18000, photo: 'salon' },
      { name: 'Crown & Comb Barbers', line: 'Barbershop · Wuse 2', rating: 4.7, from: 5000, photo: 'salon' },
      { name: 'Glow by Ifeoma', line: 'Makeup artist · Home visits', rating: 4.9, from: 35000, photo: 'store' },
    ],
    popular: ['protective-styling-appointment', 'signature-cut-and-beard-trim', 'bridal-makeup-home-visit', 'silk-press-and-trim'],
    ownerTitle: 'Fill your chairs this week.',
    ownerText: 'List your salon free and take bookings straight to WhatsApp.',
    ownerLabel: 'For salon owners',
  },
}

export const CATEGORY_PHOTOS = {
  'Electronics & Gadgets': 'phone',
  'Fashion & Clothing': 'store',
  'Events & Entertainment': 'eventhall',
  'Food & Restaurants': 'dining',
  'Home Services': 'chair',
}

// ---------- Help centre ----------
export const HELP_TOPICS = [
  { title: 'Buying & booking', text: 'Bookings, pickup, delivery and cancellations', icon: 'calendar' },
  { title: 'For businesses', text: 'Listing, verification, Premium and billing', icon: 'store' },
  { title: 'Trust & safety', text: 'Verified badges, reports and reviews', icon: 'shield' },
  { title: 'Your account', text: 'Sign-in, passwords and notifications', icon: 'user' },
]

export const FAQS = [
  { q: 'How do I book a product or service?', a: 'Open the listing, choose pickup, delivery or a time slot, and tap Book. The business confirms on WhatsApp and you pay them directly.' },
  { q: 'Do I pay through The Contour Marketing?', a: 'Not at the moment. You agree the price with the business and pay them directly. We will tell you in advance if that ever changes.' },
  { q: 'How do I cancel or reschedule a booking?', a: 'Message the business on WhatsApp from your booking page. Most businesses allow free changes up to 12 hours before your slot.' },
  { q: 'What does the Verified badge mean?', a: 'Our team reviewed the business details, confirmed the phone number and, where possible, visited the location before the listing went live.' },
  { q: 'How do I report a business or a fake listing?', a: 'Use the Report button on any listing or business profile. Our team reviews every report and removes listings that break the rules.' },
]

// ---------- Legal ----------
export const LEGAL = {
  terms: {
    title: 'Terms of use',
    intro: 'Last updated 1 December 2026 · Applies to buyers and businesses using The Contour Marketing in Nigeria.',
    sections: [
      ['What we are', 'The Contour Marketing is a directory and booking platform that connects buyers with verified local businesses in Abuja. We are not a party to sales between buyers and businesses.'],
      ['Accounts', 'You must give accurate details and keep your password safe. You are responsible for activity on your account.'],
      ['Bookings and payments', 'A booking is a request to a business. Price, availability and payment are agreed between you and the business, and payment is made to them directly.'],
      ['Business listings', 'Businesses must list only real products and services, at honest prices, with photos they own. We may remove listings that break these rules.'],
      ['Reviews', 'Reviews must describe a real experience. We do not remove honest negative reviews at a business’s request.'],
      ['Premium plans', 'Premium is billed monthly through our payment partner and renews until cancelled. Cancelling stops the next renewal.'],
    ],
  },
  privacy: {
    title: 'Privacy policy',
    intro: 'Last updated 1 December 2026 · How The Contour Marketing handles your personal information.',
    sections: [
      ['What we collect', 'Your name, email, phone number and the details you give us when you book, enquire or list a business. We also collect basic usage data to keep the site working.'],
      ['How we use it', 'To run your account, pass your enquiries and bookings to the business, send notifications you ask for, and keep the marketplace safe.'],
      ['Who sees it', 'A business sees your name and phone number only when you contact or book them. We do not sell your personal information.'],
      ['Your choices', 'You can update or delete your account at any time from account settings, and turn off notifications whenever you like.'],
      ['Keeping it safe', 'We store data with trusted providers, use encrypted connections and limit who on our team can see personal information.'],
    ],
  },
  'review-policy': {
    title: 'Review policy',
    intro: 'Last updated 1 December 2026 · How reviews work on The Contour Marketing.',
    sections: [
      ['Who can review', 'Only buyers with a completed booking or enquiry can leave a review. Reviews are marked “Verified booking”.'],
      ['What to write', 'Describe your real experience. Keep it respectful, and do not include phone numbers, addresses or other personal details.'],
      ['What we remove', 'We remove reviews that are fake, abusive, off topic or written by the business or its competitors.'],
      ['Business replies', 'Businesses can reply once to each review. They cannot delete honest reviews.'],
      ['Reporting a review', 'Use the Report button on any review. Our team checks every report and decides within a few working days.'],
    ],
  },
}

// ---------- Pricing ----------
export const PLANS = [
  { name: 'Free listing', price: '₦0', per: 'forever', text: 'Everything you need to get discovered and start receiving enquiries.', features: ['Business profile & photo gallery', 'Verified badge after review', 'WhatsApp & call buttons', 'Up to 10 listings', 'Bookings & reviews'], cta: 'List my business free', to: '/vendor/apply', tone: 'light' },
  { name: 'Premium', price: '₦50,000', per: '/ month', text: 'Stand out in your category and see what’s working.', features: ['Everything in Free', 'Featured badge on listings', 'Priority placement in search', 'Analytics: views, enquiries, bookings', 'Unlimited listings'], cta: 'Upgrade to Premium', to: '/sign-up', tone: 'dark', badge: 'Most popular' },
  { name: 'Premium Plus', price: '₦100,000', per: '/ month', text: 'For busy vendors who want top placement across Abuja.', features: ['Everything in Premium', 'Homepage “Today’s deal” slot', 'Top of category pages', 'Sponsored search placement', 'Dedicated account support'], cta: 'Talk to our team', to: '/help', tone: 'light', ghost: true },
]

export const COMPARE = [
  ['Verified business profile', '✓', '✓', '✓'],
  ['Listings (products & services)', 'Up to 10', 'Unlimited', 'Unlimited'],
  ['Bookings & direct contact', '✓', '✓', '✓'],
  ['Featured badge', '—', '✓', '✓'],
  ['Priority in search results', '—', '✓', 'Top slot'],
  ['Analytics dashboard', 'Basic', 'Full', 'Full + monthly report'],
  ['Homepage deal placement', '—', '—', '✓'],
]

export const PRICING_FAQS = [
  ['Is the free listing really free?', 'Yes. Verified businesses list for free with no time limit. Premium is optional.'],
  ['How does verification work?', 'Our team reviews your details, confirms your phone number and may visit your location before your listing goes live.'],
  ['Do you take a cut of my sales?', 'Yes, 10% on sales paid through the site. Listing is free, and you only pay when you get paid. Bookings you take directly on WhatsApp or at pickup carry no commission.'],
  ['Can I cancel Premium anytime?', 'Yes. Your plan runs to the end of the month and your listing returns to Free. Nothing is deleted.'],
]

// ---------- Service booking ----------
export const BOOKING_OPTIONS = {
  'protective-styling-appointment': [
    { title: 'Knotless braids', text: 'Mid-back length · about 4 hours', price: 32000 },
    { title: 'Cornrows with extensions', text: 'Any pattern · about 2.5 hours', price: 18000 },
    { title: 'Silk press & trim', text: 'Natural hair · about 2 hours', price: 22000 },
  ],
  'weekend-dining-experience': [
    { title: 'Dinner for 6', text: 'Three courses · about 3 hours', price: 180000 },
    { title: 'Dinner for 12', text: 'Three courses · about 3 hours', price: 320000 },
    { title: 'Dinner for 20', text: 'Three courses · about 3.5 hours', price: 500000 },
  ],
  'deep-home-refresh': [
    { title: 'Two-bedroom home', text: 'Deep clean and styling · one day', price: 65000 },
    { title: 'Three-bedroom home', text: 'Deep clean and styling · one day', price: 90000 },
    { title: 'Four-bedroom home', text: 'Deep clean and styling · one to two days', price: 120000 },
  ],
  'signature-event-styling': [
    { title: 'Small event', text: 'Up to 50 guests', price: 285000 },
    { title: 'Medium event', text: 'Up to 120 guests', price: 450000 },
    { title: 'Large event', text: 'Up to 200 guests', price: 700000 },
  ],
  'personal-styling-session': [
    { title: 'Styling session', text: '90 minutes · 5 looks built', price: 25000 },
    { title: 'Wardrobe edit', text: 'Half day at your home', price: 60000 },
    { title: 'Full wardrobe refresh', text: 'Full day, with shopping list', price: 110000 },
  ],
}

export const TIME_SLOTS = [
  ['9:00 AM', false], ['10:30 AM', true], ['12:00 PM', false], ['1:30 PM', false],
  ['3:00 PM', false], ['4:30 PM', false], ['6:00 PM', true], ['7:30 PM', false],
]

export const SERVICE_INCLUDES = ['Consultation first', 'Materials included', 'Finishing touches', 'Aftercare guidance']

// Placeholder vendor stories. Replace with real Premium vendors (and their permission) after launch.
export const VENDOR_STORIES = [
  { plan: 'Premium', paid: '₦50,000 / month', quote: 'The featured badge changed how buyers see us. More people message before they even visit.', name: 'Sample vendor A', biz: 'Electronics shop, Garki', got: ['Featured badge on all listings', 'Priority in search', 'Full analytics'], result: 'Enquiries up 2× in the first month' },
  { plan: 'Premium Plus', paid: '₦100,000 / month', quote: 'Being on the homepage deal slot brought in a whole new set of customers for our weekend offers.', name: 'Sample vendor B', biz: 'Events & home styling, Jabi', got: ['Homepage deal slot', 'Top of category page', 'Account support'], result: '9 extra bookings from deals in 30 days' },
  { plan: 'Premium', paid: '₦50,000 / month', quote: 'The analytics showed which searches find us, so we added the listings buyers actually look for.', name: 'Sample vendor C', biz: 'Beauty studio, Maitama', got: ['Full analytics dashboard', 'Unlimited listings', 'Featured badge'], result: 'Booking rate up from 0.6% to 1.2%' },
]
