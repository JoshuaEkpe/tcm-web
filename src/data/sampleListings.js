// SAMPLE DATA ONLY. These businesses, prices and ratings are made up so the pages
// have something to show. Day 3 of the frontend plan replaces this with the real API.

export const CATEGORIES = [
  'Auto & Car Services',
  'Beauty & Salons',
  'Education & Tutoring',
  'Electronics & Gadgets',
  'Events & Entertainment',
  'Fashion & Clothing',
  'Food & Restaurants',
  'Health & Pharmacy',
  'Home Services',
  'Logistics & Delivery',
]

export const AREAS = ['Garki', 'Wuse 2', 'Maitama', 'Jabi', 'Gwarinpa']

export const listings = [
  { id: 1, slug: 'weekend-dining-experience', title: 'Weekend Dining Experience', type: 'service', business: 'Luma Events & Home', verified: true, rating: 4.8, price: 180000, area: 'Abuja', category: 'Food & Restaurants', photo: 'dining' },
  { id: 2, slug: 'protective-styling-appointment', title: 'Protective Styling Appointment', type: 'service', business: 'Naya Beauty Studio', verified: true, rating: 4.7, price: 32000, area: 'Jabi', category: 'Beauty & Salons', photo: 'salon', featured: true },
  { id: 3, slug: 'deep-home-refresh', title: 'Deep Home Refresh', type: 'service', business: 'Luma Events & Home', verified: true, rating: 4.8, price: 65000, area: 'Jabi', category: 'Home Services', photo: 'chair' },
  { id: 4, slug: 'signature-event-styling', title: 'Signature Event Styling', type: 'service', business: 'Luma Events & Home', verified: true, rating: 4.8, price: 285000, area: 'Abuja', category: 'Events & Entertainment', photo: 'eventhall', featured: true },
  { id: 12, slug: 'amoxicillin-500mg-capsules', title: 'Amoxicillin 500mg Capsules (21)', type: 'product', rx: true, business: 'Greenleaf Pharmacy', verified: true, rating: 4.9, price: 4500, area: 'Wuse 2', category: 'Health & Pharmacy', photo: 'store' },
  { id: 13, slug: 'paracetamol-500mg-tablets', title: 'Paracetamol 500mg Tablets (20)', type: 'product', business: 'Greenleaf Pharmacy', verified: true, rating: 4.9, price: 800, area: 'Wuse 2', category: 'Health & Pharmacy', photo: 'store' },
  { id: 5, slug: 'nova-x5-5g-smartphone', title: 'Nova X5 5G Smartphone', type: 'product', business: 'Orbit Gadgets', verified: true, rating: 4.8, price: 329000, oldPrice: 349000, area: 'Garki', category: 'Electronics & Gadgets', photo: 'phone', featured: true },
  { id: 6, slug: 'pulse-pro-wireless-headphones', title: 'Pulse Pro Wireless Headphones', type: 'product', business: 'Orbit Gadgets', verified: true, rating: 4.8, price: 89000, oldPrice: 105000, area: 'Garki', category: 'Electronics & Gadgets', photo: 'headphones', featured: true },
  { id: 7, slug: 'personal-styling-session', title: 'Personal Styling Session', type: 'service', business: 'Aurelia House', verified: true, rating: 4.8, price: 25000, area: 'Wuse 2', category: 'Fashion & Clothing', photo: 'store' },
  { id: 8, slug: 'ayo-structured-leather-tote', title: 'Ayo Structured Leather Tote', type: 'product', business: 'Aurelia House', verified: true, rating: 4.8, price: 48500, oldPrice: 56000, area: 'Wuse 2', category: 'Fashion & Clothing', photo: 'bag', featured: true },
  { id: 20, slug: 'same-day-delivery', title: 'Same-day Delivery, Bike, Car or Van', type: 'service', delivery: true, business: 'Swift Dispatch Abuja', verified: true, rating: 4.8, price: 2500, area: 'Wuse 2', category: 'Logistics & Delivery', photo: 'bag', featured: true },
  { id: 21, slug: 'van-moving', title: 'Van Moving, 1 to 2 Rooms', type: 'service', delivery: true, business: 'Swift Dispatch Abuja', verified: true, rating: 4.8, price: 45000, area: 'Wuse 2', category: 'Logistics & Delivery', photo: 'chair' },
  { id: 9, slug: 'maths-home-lesson', title: 'Maths Lesson, JSS1 to SS3', type: 'service', lesson: true, business: 'Bright Minds Maths', verified: true, rating: 4.9, price: 6000, area: 'Gwarinpa', category: 'Education & Tutoring', photo: 'chair', featured: true },
  { id: 10, slug: 'waec-maths-crash-course', title: 'WAEC Maths Crash Course', type: 'service', lesson: true, business: 'Bright Minds Maths', verified: true, rating: 4.9, price: 12000, area: 'Gwarinpa', category: 'Education & Tutoring', photo: 'chair' },
  { id: 11, slug: 'jamb-maths-small-group', title: 'JAMB Maths Prep, Small Group', type: 'service', lesson: true, business: 'Bright Minds Maths', verified: true, rating: 4.8, price: 8000, area: 'Gwarinpa', category: 'Education & Tutoring', photo: 'store' },
]

// Landing page extras (also sample data)
export const CATEGORY_CARDS = [
  { name: 'Auto & Car Services', icon: 'bag', text: 'Mechanics, detailing, dealerships, car wash and roadside help.' },
  { name: 'Beauty & Salons', icon: 'sparkle', text: 'Trusted salons, barbers, makeup artists and spas.' },
  { name: 'Education & Tutoring', icon: 'headphones', text: 'Tutors, professional training, lessons and exam prep.' },
  { name: 'Electronics & Gadgets', icon: 'building', text: 'Phones, laptops, accessories, repairs and more.' },
  { name: 'Events & Entertainment', icon: 'store', text: 'Planners, photographers, DJs, decorators and event halls.' },
  { name: 'Fashion & Clothing', icon: 'users', text: 'Independent labels, boutiques, tailors and stylists.' },
]

export const SERVICE_CATEGORIES = [
  { name: 'Auto & Car Services', text: 'Mechanics, detailing, dealerships, car wash and auto care.' },
  { name: 'Beauty & Salons', text: 'Trusted salons, barbers, makeup artists and wellness studios.' },
  { name: 'Education & Tutoring', text: 'Tutors, professional training, lessons and learning centres.' },
  { name: 'Events & Entertainment', text: 'Planners, photographers, DJs, decorators and event specialists.' },
  { name: 'Food & Restaurants', text: 'Restaurants, catering, delivery and memorable dining across Abuja.' },
  { name: 'Home Services', text: 'Cleaning, electrical, plumbing, AC repair and skilled home care.' },
  { name: 'Logistics & Delivery', text: 'Dispatch, courier, moving and reliable last-mile delivery.' },
]

export const VENDORS = [
  { name: 'Naya Beauty Studio', category: 'Beauty & Salons', rating: 4.8, area: 'Maitama', photo: 'salon', about: 'A calm, modern beauty studio for protective styling, natural hair care and occasion makeup, known for gentle hands and punctual service.' },
  { name: 'Luma Events & Home', category: 'Events & Entertainment', rating: 4.8, area: 'Jabi', photo: 'eventhall', about: 'A detail-driven Abuja team creating warm event experiences and polished spaces through styling, catering and home care.' },
  { name: 'Greenleaf Pharmacy', category: 'Health & Pharmacy', rating: 4.9, area: 'Wuse 2', photo: 'store', about: 'A licensed neighbourhood pharmacy with a resident pharmacist. Medicines are checked for expiry and stored properly.' },
  { name: 'Orbit Gadgets', category: 'Electronics & Gadgets', rating: 4.8, area: 'Garki Area 11', photo: 'phone', about: 'A trusted gadget store offering tested smartphones, audio gear and accessories with clear pricing, product checks and after-sales support.' },
  { name: 'Swift Dispatch Abuja', category: 'Logistics & Delivery', rating: 4.8, area: 'Wuse 2', photo: 'store', delivery: true, about: 'Fast, careful dispatch and moving across Abuja by bike, car and van, with live updates on every job.' },
  { name: 'Bright Minds Maths', category: 'Education & Tutoring', rating: 4.9, area: 'Gwarinpa', photo: 'chair', teacher: true, about: 'Patient, exam-focused maths lessons for primary, JSS and SS students, at home in Abuja or online. WAEC, JAMB and Common Entrance preparation.' },
  { name: 'Aurelia House', category: 'Fashion & Clothing', rating: 4.8, area: 'Wuse 2', photo: 'store', about: 'A contemporary Abuja fashion and lifestyle studio curating locally made bags, clothing and refined accessories for everyday style.' },
]

export const TESTIMONIALS = [
  { name: 'Zainab M.', business: 'Orbit Gadgets', stars: 4, text: 'The phone was sealed and exactly as listed. Their after-sales follow-up made the purchase feel safe.' },
  { name: 'Kene O.', business: 'Naya Beauty Studio', stars: 4, text: 'Clean studio, gentle styling and they started on time. I appreciated the hair-care advice too.' },
  { name: 'Hauwa S.', business: 'Luma Events & Home', stars: 5, text: 'Luma transformed our small family celebration. Every detail was handled and the setup looked exceptional.' },
]

export const HERO_SLIDES = [
  { photo: 'phone', alt: 'A smartphone on a laptop', title: 'Shop trusted products from verified vendors', text: 'Compare real prices, photos and ratings before you buy.', cta: 'Find a product', to: '/search?type=product' },
  { photo: 'salon', alt: 'A bright hair salon', title: 'Grow your business with a free listing', text: 'Reach buyers across Abuja and build trust with verified reviews.', cta: 'List your business', to: '/vendor/apply' },
  { photo: 'dining', alt: 'A plated dinner', title: 'Hire skilled local experts with confidence', text: 'Find reviewed services for beauty, events, home care and more.', cta: 'Find a service', to: '/search?type=service' },
]
