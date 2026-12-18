export const V_LISTINGS = [
  { id: 1, title: 'Nova X5 5G Smartphone', sub: 'Electronics · Featured', photo: 'phone', type: 'Product', price: 329000, stock: 6, views: 612, bookings: 14, status: 'Live' },
  { id: 2, title: 'Pulse Pro Wireless Headphones', sub: 'Electronics · Featured', photo: 'headphones', type: 'Product', price: 89000, stock: 11, views: 388, bookings: 6, status: 'Live' },
  { id: 3, title: 'Pulse Mini Earbuds', sub: 'Electronics', photo: 'headphones', type: 'Product', price: 38500, stock: 20, views: 171, bookings: 2, status: 'Live' },
  { id: 4, title: 'Nova X3 (Refurbished, Grade A)', sub: 'Electronics', photo: 'phone', type: 'Product', price: 168000, stock: 0, views: 140, bookings: 3, status: 'Out of stock' },
  { id: 5, title: 'Phone Setup & Data Transfer', sub: 'Service · 45 min', photo: 'phone', type: 'Service', price: 7500, stock: null, views: 64, bookings: 4, status: 'Live' },
  { id: 6, title: 'Wireless Charging Pad', sub: 'Accessories', photo: 'headphones', type: 'Product', price: 18000, stock: 15, views: null, bookings: null, status: 'In review' },
  { id: 7, title: 'Nova X5 Protective Case', sub: 'Accessories', photo: 'phone', type: 'Product', price: 9500, stock: null, views: null, bookings: null, status: 'Draft' },
]
export const STATUS_TONE = { Live: 'green', 'Out of stock': 'red', 'In review': 'amber', Draft: 'gray', New: 'amber', Confirmed: 'green', Completed: 'gray', Open: 'amber', Kept: 'green', Removed: 'red', Declined: 'red', Released: 'green', Refunded: 'red' }

export const V_BOOKINGS = [
  { id: 'TCM-24817', buyer: 'Kene O.', phone: '0816 xxx 2290', title: 'Nova X5 5G Smartphone', photo: 'phone', amount: 329000, when: 'Fri, 11 Dec', how: 'Pickup in store', status: 'New', note: 'Please keep the blue colour if you have it. I can come after 4pm.', qty: 'Qty 1 · ₦329,000 each' },
  { id: 'TCM-24811', buyer: 'Ibrahim D.', phone: '0803 xxx 4410', title: 'Pulse Pro Headphones', photo: 'headphones', amount: 89000, when: 'Thu, 10 Dec', how: 'Delivery to Gwarinpa', status: 'New', note: 'Call when your rider is close.', qty: 'Qty 1 · ₦89,000 each' },
  { id: 'TCM-24790', buyer: 'Grace E.', phone: '0701 xxx 8812', title: 'Phone Setup & Data Transfer', photo: 'phone', amount: 7500, when: 'Thu, 10 Dec · 2:00 PM', how: 'At the store', status: 'New', note: 'Moving from an old Android.', qty: '45 minutes' },
  { id: 'TCM-24785', buyer: 'Ada N.', phone: '0905 xxx 1170', title: 'Pulse Mini Earbuds', photo: 'headphones', amount: 77000, when: 'Today', how: 'Pickup in store', status: 'Confirmed', note: 'Two pairs, one gift wrapped.', qty: 'Qty 2 · ₦38,500 each' },
  { id: 'TCM-24702', buyer: 'Tunde A.', phone: '0812 xxx 3345', title: 'Nova X5 5G Smartphone', photo: 'phone', amount: 329000, when: 'Sat, 6 Dec', how: 'Delivery to Wuse 2', status: 'Completed', note: '', qty: 'Qty 1 · ₦329,000 each' },
]

export const V_ENQUIRIES = [
  { id: 1, name: 'Musa K.', about: 'Nova X5 5G Smartphone', time: '10:40', unread: true, preview: 'Can you deliver to Lugbe on Saturday?',
    thread: [
      { me: false, text: 'Good afternoon. Is the Nova X5 still available in blue? And does it come with a charger in the box?', time: '10:12 AM' },
      { me: true, text: 'Good afternoon Musa! Yes, we have 2 blue units left. Charger and case are included, plus a 12-month warranty.', time: '10:31 AM' },
      { me: false, text: 'Great. Can you deliver to Lugbe on Saturday? I\'ll pay on delivery.', time: '10:40 AM' },
    ] },
  { id: 2, name: 'Fatima Y.', about: 'Pulse Pro Headphones', time: '09:15', unread: true, preview: 'Do they work with iPhone?', thread: [{ me: false, text: 'Do they work with iPhone?', time: '9:15 AM' }] },
  { id: 3, name: 'Emeka P.', about: 'Store profile', time: 'Yesterday', unread: true, preview: 'What time do you close on Sunday?', thread: [{ me: false, text: 'What time do you close on Sunday?', time: 'Yesterday' }] },
  { id: 4, name: 'Rukayat S.', about: 'Phone Setup & Data Transfer', time: 'Mon', unread: false, preview: 'Thank you, see you then!', thread: [{ me: false, text: 'Thank you, see you then!', time: 'Mon' }] },
  { id: 5, name: 'Obinna J.', about: 'Nova X3 (Refurbished)', time: 'Sun', unread: false, preview: 'Will you restock this month?', thread: [{ me: false, text: 'Will you restock this month?', time: 'Sun' }] },
]

export const V_LEADS = [
  { id: 'RQ-1191', tag: 'Today', who: 'Musa K.', area: 'Area 1', ago: 'posted 6 min ago', title: '10 wireless earbuds for staff end-of-year gifts, gift-wrapped', budget: '₦250k – ₦350k', sent: '1 of 5 quotes sent', closes: 'Closes in 47h', extra: null },
  { id: 'RQ-1189', tag: 'Today', who: 'Grace E.', area: 'Garki', ago: 'posted 22 min ago', title: 'Screen replacement for a Nova X3, cracked but still working', budget: 'Not sure', sent: '3 of 5 quotes sent', closes: 'Closes in 47h', extra: null },
  { id: 'RQ-1181', tag: 'This week', who: 'Tolu B.', area: 'Wuse 2', ago: 'posted 1 hr ago', title: 'Used laptop for a university student, 8GB RAM, under ₦250k', budget: '₦200k – ₦250k', sent: '4 of 5 quotes sent', closes: 'Closes in 46h', extra: '1 quote spot left' },
  { id: 'RQ-1176', tag: 'Flexible', who: 'Ngozi A.', area: 'Garki', ago: 'posted 3 hrs ago', title: 'Phone with a good camera for a small business Instagram page', budget: '₦150k – ₦250k', sent: '2 of 5 quotes sent', closes: 'Closes in 45h', extra: null },
]

// Launch commission: 10% of each sale paid through the site, plus the Paystack fee (1.5% + ₦100, capped at ₦2,000).
export const COMMISSION = 0.1
export const paystackFee = (paid) => Math.min(2000, Math.round(paid * 0.015 + 100))
export const vendorGets = (paid) => paid - Math.round(paid * COMMISSION) - paystackFee(paid)

export const V_PAYMENTS = [
  { title: 'Nova X5 5G Smartphone', ref: 'TCM-24817 · Wed, 9 Dec', buyer: 'Kene O.', paid: 329000, get: 0, status: 'Held · awaiting buyer', tone: 'blue' },
  { title: 'Pulse Pro Wireless Headphones', ref: 'TCM-24811 · Tue, 8 Dec', buyer: 'Ibrahim D.', paid: 89000, get: 0, status: 'Paused · dispute', tone: 'red' },
  { title: 'Pulse Mini Earbuds × 2', ref: 'TCM-24790 · Mon, 7 Dec', buyer: 'Ada N.', paid: 77000, get: 0, status: 'Payout tomorrow', tone: 'amber' },
  { title: 'Nova X5 5G Smartphone', ref: 'TCM-24702 · Sat, 6 Dec', buyer: 'Tunde A.', paid: 329000, get: 0, status: 'Paid out', tone: 'green' },
  { title: 'Phone Setup & Data Transfer', ref: 'TCM-24655 · Thu, 4 Dec', buyer: 'Grace E.', paid: 7500, get: 0, status: 'Paid out', tone: 'green' },
]

V_PAYMENTS.forEach((p) => { p.get = vendorGets(p.paid) })

export const V_REVIEWS = [
  { id: 1, name: 'Zainab M.', item: 'Nova X5 5G Smartphone', when: '2 days ago', stars: 5, text: 'The phone was sealed and exactly as listed. Their after-sales follow-up made the purchase feel safe.', reply: '' },
  { id: 2, name: 'Tunde A.', item: 'Nova X5 5G Smartphone', when: '1 week ago', stars: 5, text: 'Booked online, paid on delivery the next morning. Battery easily lasts my whole workday.', reply: 'Thank you Tunde! Enjoy the phone and reach out anytime for support.' },
  { id: 3, name: 'Chioma U.', item: 'Pulse Pro Wireless Headphones', when: '3 weeks ago', stars: 3, text: 'Sound is great, but delivery came a day later than agreed. Staff apologised and gave me a free case.', reply: 'Sorry about the delay, Chioma. We have since added a second dispatch rider for Gwarinpa.' },
]

export const A_APPROVALS = [
  { id: 'APP-0219', name: 'Luma Events & Home', photo: 'eventhall', area: 'Jabi · Hadiza L.', cat: 'Events & Entertainment', when: 'Today, 9:41 AM', phone: true, photos: true, visit: false, status: 'Pending' },
  { id: 'APP-0218', name: 'Crown & Comb Barbers', photo: 'salon', area: 'Wuse 2 · Segun F.', cat: 'Beauty & Salons', when: 'Yesterday', phone: true, photos: true, visit: false, status: 'Visit booked' },
  { id: 'APP-0215', name: "Mama Tee's Kitchen", photo: 'dining', area: 'Gwarinpa · Titilayo E.', cat: 'Food & Restaurants', when: 'Mon, 7 Dec', phone: true, photos: false, visit: false, status: 'Pending' },
  { id: 'APP-0211', name: 'FixRight Home Repairs', photo: 'store', area: 'Kubwa · Yakubu M.', cat: 'Home Services & Repairs', when: 'Sun, 6 Dec', phone: false, photos: true, visit: false, status: 'Pending' },
  { id: 'APP-0204', name: 'Aurelia House', photo: 'bag', area: 'Wuse 2 · Ifeoma A.', cat: 'Fashion & Clothing', when: 'Thu, 3 Dec', phone: true, photos: true, visit: true, status: 'Approved' },
]

export const A_BUSINESSES = [
  { name: 'Orbit Gadgets', photo: 'phone', sub: 'Electronics & Gadgets · Garki', plan: 'Free', listings: 7, rating: 4.8, reply: '52 min', status: 'Live' },
  { name: 'Naya Beauty Studio', photo: 'salon', sub: 'Beauty & Salons · Maitama', plan: 'Premium', listings: 9, rating: 4.8, reply: '35 min', status: 'Live' },
  { name: 'Luma Events & Home', photo: 'eventhall', sub: 'Events & Entertainment · Jabi', plan: 'Premium Plus', listings: 3, rating: 4.8, reply: '1 hr', status: 'Live' },
  { name: 'Aurelia House', photo: 'bag', sub: 'Fashion & Clothing · Wuse 2', plan: 'Premium', listings: 6, rating: 4.8, reply: '2 hrs', status: 'Live' },
  { name: 'Volt Hub Abuja', photo: 'headphones', sub: 'Electronics & Gadgets · Wuse 2', plan: 'Free', listings: 4, rating: 4.6, reply: '51 hrs', status: 'Live' },
  { name: 'Suya Spot Central', photo: 'dining', sub: 'Food & Restaurants · Area 1', plan: 'Free', listings: 2, rating: 3.9, reply: '3 days', status: 'Suspended' },
]

export const A_CATEGORIES = [
  ['Food & Restaurants', 'Eateries, catering, food delivery', 2], ['Fashion & Clothing', 'Boutiques, tailors, designers', 2],
  ['Beauty & Salons', 'Salons, barbers, spa, makeup', 3], ['Health & Pharmacy', 'Pharmacies, clinics, wellness', 0],
  ['Real Estate & Housing', 'Agents, rentals, property management', 0], ['Events & Entertainment', 'Planners, DJs, photographers', 2],
  ['Logistics & Delivery', 'Couriers, dispatch riders, movers', 0], ['Electronics & Gadgets', 'Phone shops, repairs, gadget stores', 3],
  ['Education & Tutoring', 'Tutorial centres, tutors, training', 0], ['Supermarkets & Grocery', 'Supermarkets, mini marts', 0],
  ['Auto & Car Services', 'Auto repair, car wash, dealers', 0], ['Home Services & Repairs', 'Plumbers, electricians, AC, cleaning', 2],
]
