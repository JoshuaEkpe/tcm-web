// SAMPLE DATA ONLY. Extra detail for the product page, business page and deals page.
// Day 3 of the frontend plan replaces this with the real API.

export const LISTING_DETAILS = {
  'same-day-delivery': {
    description: 'Pick up and drop off anywhere in Abuja within hours. You pay by distance, see the price before you book, and the rider only hands over your parcel against a 4-digit code.',
    stock: 'Riders available now',
    options: [['Bike', 'Up to 10 kg'], ['Car', 'Up to 30 kg'], ['Van', 'Moving and large loads']],
    specsTitle: 'About this service',
    specs: [['Vehicles', 'Bike, car or van'], ['Pricing', 'Base fee plus per km'], ['Pickup', 'Within 2 hours'], ['Proof', '4-digit delivery code'], ['Payment', 'Held until delivered']],
    reviewCount: 52,
    trust: ['Verified business', 'Live updates on every job', 'Payment held until delivered'],
  },
  'van-moving': {
    description: 'A van and two helpers for a one or two room move inside Abuja. Careful loading, blankets and straps included.',
    stock: 'Riders available now',
    options: [['Bike', 'Up to 10 kg'], ['Car', 'Up to 30 kg'], ['Van', 'Moving and large loads']],
    specsTitle: 'About this service',
    specs: [['Vehicle', 'Van with 2 helpers'], ['Pricing', 'Fixed by distance'], ['Includes', 'Blankets and straps'], ['Proof', '4-digit delivery code'], ['Payment', 'Held until delivered']],
    reviewCount: 52,
    trust: ['Verified business', 'Live updates on every job', 'Payment held until delivered'],
  },
  'amoxicillin-500mg-capsules': {
    description: 'An antibiotic for bacterial infections. It is a prescription medicine, so the pharmacist checks your prescription before handing it over.',
    stock: 'In stock',
    options: [['Pickup in store', 'Wuse 2 · Free']],
    specsTitle: 'Medicine details',
    specs: [['Strength', '500mg'], ['Pack', '21 capsules'], ['Prescription', 'Required'], ['Expiry', 'Dec 2027'], ['Form', 'Capsule'], ['Storage', 'Cool, dry place']],
    reviewCount: 31,
    trust: ['Licensed pharmacy', 'Checked for expiry', 'Pharmacist on duty'],
  },
  'paracetamol-500mg-tablets': {
    description: 'Pain and fever relief. Available without a prescription. Do not take more than the dose on the pack.',
    stock: 'In stock',
    options: [['Pickup in store', 'Wuse 2 · Free']],
    specsTitle: 'Medicine details',
    specs: [['Strength', '500mg'], ['Pack', '20 tablets'], ['Prescription', 'Not needed'], ['Expiry', 'Mar 2028'], ['Form', 'Tablet'], ['Storage', 'Cool, dry place']],
    reviewCount: 31,
    trust: ['Licensed pharmacy', 'Checked for expiry', 'Pharmacist on duty'],
  },
  'maths-home-lesson': {
    description: 'One-to-one maths lessons that follow your school scheme of work. Every lesson ends with practice questions and a short progress note for the parent.',
    stock: 'Taking new students',
    options: [['Online', 'Google Meet · No travel'], ['At your home', 'Gwarinpa, Kubwa, Garki, Wuse']],
    specsTitle: 'About this lesson',
    specs: [['Levels', 'JSS1 to SS3'], ['Length', '1 hour'], ['Group size', 'One to one'], ['Where', 'Online or at home'], ['Materials', 'Past questions included'], ['Trial', 'First 20 minutes free']],
    reviewCount: 17,
    trust: ['Verified teacher', 'Free 20-minute trial', 'Progress note after every lesson'],
  },
  'waec-maths-crash-course': {
    description: 'A five-week revision plan that works through every WAEC maths topic with timed past questions and corrections.',
    stock: 'Taking new students',
    options: [['Online', 'Google Meet · No travel'], ['At your home', 'Gwarinpa, Kubwa, Garki, Wuse']],
    specsTitle: 'About this lesson',
    specs: [['Levels', 'SS3'], ['Length', '2 hours'], ['Group size', 'One to one'], ['Where', 'Online'], ['Materials', 'Past questions included'], ['Trial', 'First 20 minutes free']],
    reviewCount: 17,
    trust: ['Verified teacher', 'Free 20-minute trial', 'Progress note after every lesson'],
  },
  'jamb-maths-small-group': {
    description: 'Small-group JAMB maths practice, four students at most, with weekly mock tests and score tracking.',
    stock: 'Taking new students',
    options: [['Online', 'Google Meet · No travel'], ['At your home', 'Gwarinpa, Kubwa, Garki, Wuse']],
    specsTitle: 'About this lesson',
    specs: [['Levels', 'SS3'], ['Length', '90 minutes'], ['Group size', 'Up to 4 students'], ['Where', 'Online'], ['Materials', 'Mock tests included'], ['Trial', 'First 20 minutes free']],
    reviewCount: 17,
    trust: ['Verified teacher', 'Free 20-minute trial', 'Progress note after every lesson'],
  },
  'nova-x5-5g-smartphone': {
    description: 'A fast, reliable 5G smartphone with a bright display, all-day battery, dual SIM support and a crisp everyday camera system. Sealed in box, with a 12-month vendor warranty.',
    stock: '6 in stock',
    options: [['Pickup in store', 'Garki Area 11 · Free'], ['Delivery in Abuja', 'Agreed with vendor']],
    specsTitle: 'What you get',
    specs: [['Display', '6.5" FHD+ 120Hz'], ['Storage', '128GB · 8GB RAM'], ['Network', '5G · Dual SIM'], ['Battery', '5,000 mAh, fast charge'], ['Camera', '50MP main · 16MP selfie'], ['Warranty', '12 months (vendor)']],
    reviewCount: 24,
    trust: ['Verified vendor', 'Direct contact', 'Sealed in box'],
  },
  'pulse-pro-wireless-headphones': {
    description: 'Over-ear wireless headphones with active noise cancelling, deep bass and up to 40 hours of battery. Comes with a hard case and charging cable.',
    stock: '12 in stock',
    options: [['Pickup in store', 'Garki Area 11 · Free'], ['Delivery in Abuja', 'Agreed with vendor']],
    specsTitle: 'What you get',
    specs: [['Type', 'Over-ear, wireless'], ['Battery', 'Up to 40 hours'], ['Noise control', 'Active cancelling'], ['Connection', 'Bluetooth 5.3'], ['In the box', 'Case and USB-C cable'], ['Warranty', '6 months (vendor)']],
    reviewCount: 18,
    trust: ['Verified vendor', 'Direct contact', 'Tested before sale'],
  },
  'ayo-structured-leather-tote': {
    description: 'A structured leather tote made locally in Abuja, with a magnetic clasp, inner zip pocket and a detachable strap. Finished by hand and available in red.',
    stock: '4 in stock',
    options: [['Pickup in store', 'Wuse 2 · Free'], ['Delivery in Abuja', 'Agreed with vendor']],
    specsTitle: 'What you get',
    specs: [['Material', 'Genuine leather'], ['Size', '32 × 26 × 12 cm'], ['Closure', 'Magnetic clasp'], ['Lining', 'Cotton with zip pocket'], ['Strap', 'Detachable, adjustable'], ['Made', 'Handmade in Abuja']],
    reviewCount: 9,
    trust: ['Verified vendor', 'Direct contact', 'Locally made'],
  },
  'weekend-dining-experience': {
    description: 'A private three-course weekend dining experience for small groups, with seasonal menus, table styling and serving staff handled by the Luma team.',
    stock: 'Slots open this week',
    options: [['At the venue', 'Abuja · Agreed with vendor'], ['At your location', 'Travel fee agreed']],
    specsTitle: 'What’s included',
    specs: [['Courses', 'Three-course menu'], ['Group size', '6 to 20 guests'], ['Setup', 'Table styling included'], ['Staff', 'Servers on hand'], ['Duration', 'About 3 hours'], ['Booking', 'Deposit to confirm']],
    reviewCount: 14,
    trust: ['Verified provider', 'Direct contact', 'Reviewed by buyers'],
  },
  'protective-styling-appointment': {
    description: 'A relaxed protective styling session with a consultation, wash and a long-lasting finish. Natural hair care advice is included with every booking.',
    stock: 'Slots open this week',
    options: [['At the studio', 'Maitama · Free'], ['At your location', 'Travel fee agreed']],
    specsTitle: 'What’s included',
    specs: [['Consultation', 'Included'], ['Wash and prep', 'Included'], ['Styling time', '3 to 5 hours'], ['Products', 'Provided by the studio'], ['Aftercare', 'Hair-care advice'], ['Booking', 'Deposit to confirm']],
    reviewCount: 31,
    trust: ['Verified provider', 'Direct contact', 'Reviewed by buyers'],
  },
  'deep-home-refresh': {
    description: 'A full home refresh by a trained team: deep cleaning, light styling and small touch-ups so your space feels new again.',
    stock: 'Slots open this week',
    options: [['At your home', 'Abuja · Free visit'], ['Quote first', 'Send details to the vendor']],
    specsTitle: 'What’s included',
    specs: [['Cleaning', 'Deep clean, all rooms'], ['Styling', 'Light re-arrangement'], ['Team', '3 trained staff'], ['Duration', 'One working day'], ['Supplies', 'Brought by the team'], ['Booking', 'Deposit to confirm']],
    reviewCount: 11,
    trust: ['Verified provider', 'Direct contact', 'Reviewed by buyers'],
  },
  'signature-event-styling': {
    description: 'Full event styling for weddings, birthdays and corporate days: layout, décor, lighting and on-the-day coordination, all from one local team.',
    stock: 'Slots open this month',
    options: [['At your venue', 'Abuja · Agreed with vendor'], ['At Luma’s hall', 'Jabi · Quote first']],
    specsTitle: 'What’s included',
    specs: [['Planning', 'One planning session'], ['Décor', 'Tables, florals, lighting'], ['Setup', 'Done before guests arrive'], ['Coordination', 'On the day'], ['Guests', 'Up to 200'], ['Booking', 'Deposit to confirm']],
    reviewCount: 22,
    trust: ['Verified provider', 'Direct contact', 'Reviewed by buyers'],
  },
  'personal-styling-session': {
    description: 'A one-to-one wardrobe session with a stylist: fit, colour and outfit building from pieces you already own and a few new finds.',
    stock: 'Slots open this week',
    options: [['In the studio', 'Wuse 2 · Free'], ['At your home', 'Travel fee agreed']],
    specsTitle: 'What’s included',
    specs: [['Session', '90 minutes'], ['Wardrobe review', 'Included'], ['Outfits', '5 looks built'], ['Shopping list', 'Provided after'], ['Stylist', 'Senior stylist'], ['Booking', 'Deposit to confirm']],
    reviewCount: 8,
    trust: ['Verified provider', 'Direct contact', 'Reviewed by buyers'],
  },
}

export const PRODUCT_REVIEWS = [
  { name: 'Zainab M.', note: 'Picked up in Garki · Nov 2026', stars: 5, text: 'The phone was sealed and exactly as listed. Their after-sales follow-up made the purchase feel safe.' },
  { name: 'Tunde A.', note: 'Delivered to Wuse 2 · Oct 2026', stars: 5, text: 'Booked online, paid on delivery the next morning. Battery easily lasts my whole workday.' },
]

export const RATING_BARS = [[5, 20], [4, 3], [3, 1], [2, 0], [1, 0]]

export const BUSINESS_DETAILS = {
  'naya-beauty-studio': { openNow: 'Open now · closes 7pm', reviews: 31, since: 'Jan 2026', address: '8 Ibrahim Babangida Way, Maitama', phone: '+234 803 555 0142', instagram: '@nayabeauty.abj', hours: [['Mon – Sat', '9:00 AM – 7:00 PM'], ['Sunday', 'Closed']], verifiedOn: 'Feb 2026' },
  'luma-events-and-home': { openNow: 'Open now · closes 7pm', reviews: 46, since: 'Mar 2026', address: 'Plot 14, Obafemi Awolowo Way, Jabi', phone: '+234 803 000 1142', instagram: '@lumaevents.abj', hours: [['Mon – Fri', '9:00 AM – 7:00 PM'], ['Saturday', '10:00 AM – 6:00 PM'], ['Sunday', 'By appointment']], verifiedOn: 'Mar 2026' },
  'greenleaf-pharmacy': { openNow: 'Open now · closes 9pm', reviews: 31, since: 'Aug 2026', address: 'Plot 14, Aminu Kano Crescent, Wuse 2', phone: '+234 803 555 0120', instagram: '@greenleafpharmacy.ng', hours: [['Mon – Sat', '8:00 AM – 9:00 PM'], ['Sunday', '12:00 PM – 6:00 PM']], verifiedOn: 'Aug 2026' },
  'orbit-gadgets': { openNow: 'Open now · closes 8pm', reviews: 24, since: 'Feb 2026', address: 'Shop 22, Garki Area 11 Market', phone: '+234 803 555 0188', instagram: '@orbitgadgets.ng', hours: [['Mon – Sat', '9:00 AM – 8:00 PM'], ['Sunday', '1:00 PM – 6:00 PM']], verifiedOn: 'Feb 2026' },
  'bright-minds-maths': { openNow: 'Taking students · replies in 1 hour', reviews: 17, since: 'Sep 2026', address: 'Home lessons across Gwarinpa, Kubwa, Garki and Wuse. Online lessons anywhere.', phone: '+234 803 555 0166', instagram: '@brightmindsmaths', hours: [['Mon – Fri', '3:00 PM – 8:00 PM'], ['Saturday', '8:00 AM – 2:00 PM'], ['Sunday', 'Closed']], verifiedOn: 'Oct 2026' },
  'swift-dispatch-abuja': { openNow: 'Riders available now', reviews: 52, since: 'Aug 2026', address: 'Dispatch across Abuja: Wuse 2, Maitama, Garki, Jabi, Gwarinpa, Kubwa and Lugbe.', phone: '+234 809 555 0142', instagram: '@swiftdispatchabuja', hours: [['Mon – Sat', '7:00 AM – 9:00 PM'], ['Sunday', '10:00 AM – 6:00 PM']], verifiedOn: 'Sep 2026' },
  'aurelia-house': { openNow: 'Open now · closes 6pm', reviews: 17, since: 'Apr 2026', address: '12 Aminu Kano Crescent, Wuse 2', phone: '+234 803 555 0120', instagram: '@aureliahouse.ng', hours: [['Mon – Sat', '10:00 AM – 6:00 PM'], ['Sunday', 'Closed']], verifiedOn: 'Apr 2026' },
}

// Deals page. "hoursLeft" drives the "Ending soon" filter.
export const DEALS = [
  { id: 'd1', slug: 'pulse-pro-wireless-headphones', title: 'Pulse Pro Wireless Headphones', type: 'product', business: 'Orbit Gadgets', verified: true, rating: 4.8, price: 89000, oldPrice: 105000, area: 'Garki', photo: 'headphones', featured: true, hoursLeft: 9 },
  { id: 'd2', slug: 'ayo-structured-leather-tote', title: 'Ayo Structured Leather Tote', type: 'product', business: 'Aurelia House', verified: true, rating: 4.8, price: 48500, oldPrice: 56000, area: 'Wuse 2', photo: 'bag', featured: true, hoursLeft: 20 },
  { id: 'd3', slug: 'nova-x3-refurbished', title: 'Nova X3 (Refurbished, Grade A)', type: 'product', business: 'Orbit Gadgets', verified: true, rating: 4.8, price: 168000, oldPrice: 190000, area: 'Garki', photo: 'phone', hoursLeft: 30 },
  { id: 'd4', slug: 'weekend-dining-experience', title: 'Weekend Dining Experience', type: 'service', business: 'Luma Events & Home', verified: true, rating: 4.8, price: 150000, oldPrice: 180000, area: 'Abuja', photo: 'dining', featured: true, hoursLeft: 6 },
  { id: 'd5', slug: 'deep-home-refresh', title: 'Deep Home Refresh', type: 'service', business: 'Luma Events & Home', verified: true, rating: 4.8, price: 55000, oldPrice: 65000, area: 'Jabi', photo: 'chair', hoursLeft: 14 },
  { id: 'd6', slug: 'personal-styling-session', title: 'Personal Styling Session', type: 'service', business: 'Aurelia House', verified: true, rating: 4.8, price: 20000, oldPrice: 25000, area: 'Wuse 2', photo: 'store', hoursLeft: 40 },
]

// Listings that exist only for the category page (not in the main catalogue).
export const EXTRA_LISTINGS = [
  { id: 'x1', slug: 'signature-cut-and-beard-trim', title: 'Signature Cut & Beard Trim', type: 'service', business: 'Crown & Comb Barbers', verified: true, rating: 4.7, price: 7500, area: 'Wuse 2', category: 'Beauty & Salons', photo: 'salon' },
  { id: 'x2', slug: 'bridal-makeup-home-visit', title: 'Bridal Makeup (Home Visit)', type: 'service', business: 'Glow by Ifeoma', verified: true, rating: 4.9, price: 60000, area: 'Abuja', category: 'Beauty & Salons', photo: 'store', featured: true },
  { id: 'x3', slug: 'silk-press-and-trim', title: 'Silk Press & Trim', type: 'service', business: 'Naya Beauty Studio', verified: true, rating: 4.8, price: 22000, area: 'Maitama', category: 'Beauty & Salons', photo: 'salon' },
]

// What a teacher's storefront shows besides the lessons. In the backend this is the teacher's profile.
export const TEACHER_INFO = {
  'bright-minds-maths': {
    title: 'Mrs Adaeze Nwosu, B.Sc. Mathematics Education',
    years: '9 years teaching',
    subjects: ['Mathematics', 'Further Mathematics'],
    levels: ['Primary 6 Common Entrance', 'JSS1 to JSS3', 'SS1 to SS3', 'WAEC and JAMB'],
    modes: ['Online (Google Meet)', 'At your home'],
    areas: 'Gwarinpa, Kubwa, Garki and Wuse 2',
    credentials: ['Qualification checked by our team', 'Teaching certificate (TRCN) seen', 'Identity confirmed'],
    how: ['Free 20-minute first session so your child meets the teacher', 'Lessons follow the school scheme of work', 'A short progress note after every lesson', 'Reschedule free up to 12 hours before'],
    packs: [['Single lesson', '1 hour', 6000], ['4-lesson pack', 'Once a week for a month', 22000], ['WAEC crash course', '5 weeks, 2 hours a week', 60000]],
  },
}
