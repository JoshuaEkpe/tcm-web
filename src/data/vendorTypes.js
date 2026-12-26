// SAMPLE DATA ONLY. One vendor dashboard, three shapes.
// The type a vendor picks when they apply (products, services, teaching, or both)
// decides the menu, the wording and the sample data they see. The category only
// changes the extra fields in the listing form (see CATEGORY_FIELDS).
// When the backend arrives, `type` comes from the vendor account and this data comes from the API.
import { V_LISTINGS, V_BOOKINGS, V_ENQUIRIES, V_LEADS, V_PAYMENTS, V_REVIEWS, vendorGets } from './dash'

export const OFFER_TO_TYPE = { Products: 'products', Services: 'services', Teaching: 'teaching', Both: 'both' }

const pay = (rows) => rows.map((r) => ({ ...r, get: vendorGets(r.paid) }))

/* ---------------- services: Naya Beauty Studio ---------------- */
const SERVICES = {
  listings: [
    { id: 1, title: 'Protective Styling Appointment', sub: 'Hair · 3 hrs · At the studio', photo: 'salon', type: 'Service', price: 32000, duration: 180, views: 540, bookings: 21, status: 'Live' },
    { id: 2, title: 'Silk Press & Trim', sub: 'Hair · 90 min · At the studio', photo: 'salon', type: 'Service', price: 18000, duration: 90, views: 310, bookings: 12, status: 'Live' },
    { id: 3, title: 'Bridal Makeup (home visit)', sub: 'Makeup · 2 hrs · Home visit', photo: 'store', type: 'Service', price: 85000, duration: 120, views: 266, bookings: 5, status: 'Live' },
    { id: 4, title: 'Natural Hair Treatment', sub: 'Hair · 60 min · At the studio', photo: 'salon', type: 'Service', price: 12000, duration: 60, views: 188, bookings: 7, status: 'Live' },
    { id: 5, title: 'Knotless Braids, Medium', sub: 'Hair · 4 hrs · At the studio', photo: 'salon', type: 'Service', price: 45000, duration: 240, views: null, bookings: null, status: 'In review' },
    { id: 6, title: 'Gele & Makeup Combo', sub: 'Makeup · 2 hrs · Home visit', photo: 'store', type: 'Service', price: 55000, duration: 120, views: null, bookings: null, status: 'Draft' },
  ],
  bookings: [
    { id: 'TCM-25031', buyer: 'Zainab M.', phone: '0803 xxx 7712', title: 'Protective Styling Appointment', photo: 'salon', amount: 32000, when: 'Fri, 11 Dec · 10:00 AM', how: 'At the studio', status: 'New', note: 'First time with you. I have long, thick hair.', qty: '3 hours' },
    { id: 'TCM-25029', buyer: 'Hauwa B.', phone: '0816 xxx 0041', title: 'Bridal Makeup (home visit)', photo: 'store', amount: 85000, when: 'Sat, 12 Dec · 7:00 AM', how: 'Home visit · Jabi', status: 'New', note: 'Wedding at 11am. Two bridesmaids may join.', qty: '2 hours' },
    { id: 'TCM-25026', buyer: 'Ifeoma A.', phone: '0905 xxx 6620', title: 'Silk Press & Trim', photo: 'salon', amount: 18000, when: 'Thu, 10 Dec · 2:00 PM', how: 'At the studio', status: 'New', note: '', qty: '90 minutes' },
    { id: 'TCM-25019', buyer: 'Chiamaka O.', phone: '0701 xxx 3308', title: 'Natural Hair Treatment', photo: 'salon', amount: 12000, when: 'Today · 4:00 PM', how: 'At the studio', status: 'Confirmed', note: 'Please use the sulphate-free shampoo.', qty: '60 minutes' },
    { id: 'TCM-24988', buyer: 'Amina S.', phone: '0812 xxx 9051', title: 'Protective Styling Appointment', photo: 'salon', amount: 32000, when: 'Sat, 5 Dec · 11:00 AM', how: 'At the studio', status: 'Completed', note: '', qty: '3 hours' },
  ],
  enquiries: [
    { id: 1, name: 'Zainab M.', about: 'Protective Styling Appointment', time: '10:40', unread: true, preview: 'Do you provide the hair, or should I bring mine?', thread: [{ me: false, text: 'Do you provide the hair, or should I bring mine?', time: '10:40 AM' }] },
    { id: 2, name: 'Hauwa B.', about: 'Bridal Makeup (home visit)', time: '09:15', unread: true, preview: 'Can you come to Jabi by 7am on Saturday?', thread: [{ me: false, text: 'Good morning. Can you come to Jabi by 7am on Saturday? We are three people.', time: '9:15 AM' }, { me: true, text: 'Good morning Hauwa! Yes, 7am works. For three people I would bring my assistant, so the price changes a little.', time: '9:40 AM' }] },
    { id: 3, name: 'Ngozi A.', about: 'Studio profile', time: 'Yesterday', unread: true, preview: 'Do you open on Sundays?', thread: [{ me: false, text: 'Do you open on Sundays?', time: 'Yesterday' }] },
    { id: 4, name: 'Rukayat S.', about: 'Natural Hair Treatment', time: 'Mon', unread: false, preview: 'Thank you, see you then!', thread: [{ me: false, text: 'Thank you, see you then!', time: 'Mon' }] },
  ],
  leads: [
    { id: 'RQ-1301', tag: 'Today', who: 'Hauwa B.', area: 'Jabi', ago: 'posted 9 min ago', title: 'Bridal makeup and gele for the bride plus 3 bridesmaids, 19 December, at home', budget: '₦180k – ₦250k', sent: '1 of 5 quotes sent', closes: 'Closes in 47h', extra: null },
    { id: 'RQ-1297', tag: 'Today', who: 'Chinelo E.', area: 'Maitama', ago: 'posted 40 min ago', title: 'Knotless braids for a 12 year old, mid-back length, this Saturday', budget: '₦40k – ₦60k', sent: '2 of 5 quotes sent', closes: 'Closes in 47h', extra: null },
    { id: 'RQ-1290', tag: 'This week', who: 'Tolu B.', area: 'Wuse 2', ago: 'posted 2 hrs ago', title: 'Makeup for a graduation photoshoot, 2 people', budget: '₦60k – ₦90k', sent: '4 of 5 quotes sent', closes: 'Closes in 45h', extra: '1 quote spot left' },
  ],
  payments: pay([
    { title: 'Bridal Makeup (home visit)', ref: 'TCM-25029 · Wed, 9 Dec', buyer: 'Hauwa B.', paid: 85000, status: 'Held · awaiting buyer', tone: 'blue' },
    { title: 'Protective Styling Appointment', ref: 'TCM-25031 · Wed, 9 Dec', buyer: 'Zainab M.', paid: 32000, status: 'Held · awaiting buyer', tone: 'blue' },
    { title: 'Natural Hair Treatment', ref: 'TCM-25019 · Mon, 7 Dec', buyer: 'Chiamaka O.', paid: 12000, status: 'Payout tomorrow', tone: 'amber' },
    { title: 'Protective Styling Appointment', ref: 'TCM-24988 · Sat, 5 Dec', buyer: 'Amina S.', paid: 32000, status: 'Paid out', tone: 'green' },
    { title: 'Silk Press & Trim', ref: 'TCM-24950 · Thu, 3 Dec', buyer: 'Grace E.', paid: 18000, status: 'Paid out', tone: 'green' },
  ]),
  reviews: [
    { id: 1, name: 'Amina S.', item: 'Protective Styling Appointment', when: '3 days ago', stars: 5, text: 'Gentle hands and she started exactly on time. My braids lasted six weeks.', reply: '' },
    { id: 2, name: 'Grace E.', item: 'Silk Press & Trim', when: '1 week ago', stars: 5, text: 'The studio is calm and clean. I booked online and paid before I even arrived.', reply: 'Thank you Grace! See you at your next trim.' },
    { id: 3, name: 'Chioma U.', item: 'Natural Hair Treatment', when: '3 weeks ago', stars: 4, text: 'Lovely treatment, but I waited 20 minutes past my slot. Staff apologised.', reply: 'Sorry about the wait, Chioma. We now leave a 15 minute gap between clients.' },
  ],
}

/* ---------------- teaching: Bright Minds Maths ---------------- */
const TEACHING = {
  listings: [
    { id: 1, title: 'Maths Home Lesson, JSS1 to SS3', sub: 'Maths · 1 hr · In person', photo: 'chair', type: 'Lesson', price: 6000, duration: 60, views: 402, bookings: 18, status: 'Live' },
    { id: 2, title: 'WAEC Maths Crash Course (online)', sub: 'Maths · 2 hrs · Online', photo: 'chair', type: 'Lesson', price: 12000, duration: 120, views: 355, bookings: 9, status: 'Live' },
    { id: 3, title: 'JAMB Maths Prep, small group', sub: 'Maths · 90 min · Group of 4', photo: 'store', type: 'Lesson', price: 8000, duration: 90, views: 247, bookings: 6, status: 'Live' },
    { id: 4, title: 'Further Maths, SS2 to SS3', sub: 'Further Maths · 1 hr · Online or in person', photo: 'chair', type: 'Lesson', price: 9000, duration: 60, views: 119, bookings: 3, status: 'Live' },
    { id: 5, title: 'Primary 6 Common Entrance Maths', sub: 'Maths · 1 hr · In person', photo: 'chair', type: 'Lesson', price: 5000, duration: 60, views: null, bookings: null, status: 'In review' },
  ],
  bookings: [
    { id: 'TCM-25107', buyer: 'Mrs Bello (for Zainab, SS2)', phone: '0803 xxx 1190', title: 'Maths Home Lesson, JSS1 to SS3', photo: 'chair', amount: 6000, when: 'Fri, 11 Dec · 4:00 PM', how: 'Home lesson · Gwarinpa', status: 'New', note: 'She struggles with quadratic equations.', qty: '1 hour' },
    { id: 'TCM-25104', buyer: 'Mr Eze (for Chidi, SS3)', phone: '0816 xxx 5520', title: 'WAEC Maths Crash Course (online)', photo: 'chair', amount: 12000, when: 'Sat, 12 Dec · 10:00 AM', how: 'Online · Google Meet', status: 'New', note: 'WAEC starts in 5 weeks.', qty: '2 hours' },
    { id: 'TCM-25098', buyer: 'Ada N. (adult learner)', phone: '0905 xxx 7731', title: 'Maths Home Lesson, JSS1 to SS3', photo: 'chair', amount: 6000, when: 'Thu, 10 Dec · 6:00 PM', how: 'Online · Google Meet', status: 'Confirmed', note: 'Preparing for a bank aptitude test.', qty: '1 hour' },
    { id: 'TCM-25090', buyer: 'Mrs Yusuf (for Maryam, SS3)', phone: '0701 xxx 4408', title: 'JAMB Maths Prep, small group', photo: 'store', amount: 8000, when: 'Today · 5:00 PM', how: 'Online · Google Meet', status: 'Confirmed', note: '', qty: '90 minutes' },
    { id: 'TCM-25060', buyer: 'Mr Okon (for Ime, JSS2)', phone: '0812 xxx 2284', title: 'Maths Home Lesson, JSS1 to SS3', photo: 'chair', amount: 6000, when: 'Sat, 5 Dec · 3:00 PM', how: 'Home lesson · Kubwa', status: 'Completed', note: '', qty: '1 hour' },
  ],
  enquiries: [
    { id: 1, name: 'Mrs Bello', about: 'Maths Home Lesson', time: '10:40', unread: true, preview: 'Do you teach JSS2 at home in Gwarinpa?', thread: [{ me: false, text: 'Good morning. Do you teach JSS2 at home in Gwarinpa? My son is behind in algebra.', time: '10:40 AM' }] },
    { id: 2, name: 'Mr Eze', about: 'WAEC Maths Crash Course', time: '09:15', unread: true, preview: 'Is there a trial class before I pay?', thread: [{ me: false, text: 'Is there a trial class before I pay?', time: '9:15 AM' }, { me: true, text: 'Yes. The first 20 minutes are free so your son can meet me and we can find where he needs help.', time: '9:50 AM' }] },
    { id: 3, name: 'Ada N.', about: 'Profile', time: 'Yesterday', unread: true, preview: 'Do you teach adults?', thread: [{ me: false, text: 'Do you teach adults?', time: 'Yesterday' }] },
    { id: 4, name: 'Mrs Yusuf', about: 'JAMB Maths Prep', time: 'Mon', unread: false, preview: 'Thank you, we will be there.', thread: [{ me: false, text: 'Thank you, we will be there.', time: 'Mon' }] },
  ],
  leads: [
    { id: 'RQ-1401', tag: 'Today', who: 'Mrs Bello', area: 'Gwarinpa', ago: 'posted 12 min ago', title: 'Maths tutor for SS2, two evenings a week, at home, until WAEC', budget: '₦30k – ₦50k / month', sent: '1 of 5 quotes sent', closes: 'Closes in 47h', extra: null },
    { id: 'RQ-1396', tag: 'Today', who: 'Mr Eze', area: 'Garki', ago: 'posted 35 min ago', title: 'Online WAEC Maths revision for 5 weeks, weekends only', budget: '₦60k – ₦90k', sent: '2 of 5 quotes sent', closes: 'Closes in 47h', extra: null },
    { id: 'RQ-1388', tag: 'This week', who: 'Ngozi A.', area: 'Wuse 2', ago: 'posted 3 hrs ago', title: 'Maths for adult learner, aptitude test in January', budget: 'Not sure', sent: '3 of 5 quotes sent', closes: 'Closes in 44h', extra: null },
  ],
  payments: pay([
    { title: 'WAEC Maths Crash Course (online)', ref: 'TCM-25104 · Wed, 9 Dec', buyer: 'Mr Eze', paid: 12000, status: 'Held · awaiting lesson', tone: 'blue' },
    { title: 'Maths Home Lesson, JSS1 to SS3', ref: 'TCM-25107 · Wed, 9 Dec', buyer: 'Mrs Bello', paid: 6000, status: 'Held · awaiting lesson', tone: 'blue' },
    { title: 'JAMB Maths Prep, small group', ref: 'TCM-25090 · Mon, 7 Dec', buyer: 'Mrs Yusuf', paid: 8000, status: 'Payout tomorrow', tone: 'amber' },
    { title: 'Maths Home Lesson, JSS1 to SS3', ref: 'TCM-25060 · Sat, 5 Dec', buyer: 'Mr Okon', paid: 6000, status: 'Paid out', tone: 'green' },
    { title: 'Further Maths, SS2 to SS3', ref: 'TCM-25021 · Thu, 3 Dec', buyer: 'Mrs Aliyu', paid: 9000, status: 'Paid out', tone: 'green' },
  ]),
  reviews: [
    { id: 1, name: 'Mrs Okon', item: 'Maths Home Lesson', when: '4 days ago', stars: 5, text: 'My son went from 38 to 71 in one term. She explains slowly and gives him practice questions.', reply: '' },
    { id: 2, name: 'Mr Eze', item: 'WAEC Maths Crash Course', when: '2 weeks ago', stars: 5, text: 'Very organised. She sends a summary after every class so I know what was covered.', reply: 'Thank you Mr Eze. Chidi is working hard!' },
    { id: 3, name: 'Ada N.', item: 'Maths Home Lesson (online)', when: '3 weeks ago', stars: 4, text: 'Great teacher. The first class started 10 minutes late because of my network.', reply: 'No problem Ada. We now test the link five minutes before each class.' },
  ],
  students: [
    { id: 1, name: 'Zainab Bello', level: 'SS2', subject: 'Maths', mode: 'Home · Gwarinpa', since: 'Oct 2026', sessions: 12, attended: 12, next: 'Fri, 11 Dec · 4:00 PM', parent: 'Mrs Bello', phone: '0803 xxx 1190', progress: 68, flag: 'Active',
      topics: [['Algebra', 85], ['Quadratic equations', 55], ['Word problems', 40], ['Geometry', 70]],
      history: [['Sat, 5 Dec', 'Quadratic equations', 'Factorising is clear. Completing the square still shaky.'], ['Wed, 2 Dec', 'Word problems', 'Struggles to turn the story into an equation. Gave 6 practice questions.'], ['Sat, 28 Nov', 'Algebra', 'Scored 8/10 on the quiz.']],
      note: 'Improving on quadratics. Needs more practice on word problems.' },
    { id: 2, name: 'Chidi Eze', level: 'SS3', subject: 'Maths (WAEC)', mode: 'Online', since: 'Nov 2026', sessions: 4, attended: 4, next: 'Sat, 12 Dec · 10:00 AM', parent: 'Mr Eze', phone: '0816 xxx 5520', progress: 52, flag: 'Exam in 5 weeks',
      topics: [['Algebra', 80], ['Trigonometry', 30], ['Statistics', 60], ['Mensuration', 45]],
      history: [['Sat, 5 Dec', 'Trigonometry', 'SOH CAH TOA understood. Struggles with bearings.'], ['Sat, 28 Nov', 'Statistics', 'Mean, median and mode done. Did two past questions.']],
      note: 'Five weeks to WAEC. Strong on algebra, weak on trigonometry.' },
    { id: 3, name: 'Maryam Yusuf', level: 'SS3', subject: 'Maths (JAMB)', mode: 'Online', since: 'Sep 2026', sessions: 9, attended: 8, next: 'Today · 5:00 PM', parent: 'Mrs Yusuf', phone: '0701 xxx 4408', progress: 74, flag: 'Active',
      topics: [['Number bases', 90], ['Logarithms', 75], ['Sequences', 70], ['Probability', 55]],
      history: [['Mon, 7 Dec', 'Past questions', 'Timed paper: 62%. Lost time on probability.'], ['Thu, 3 Dec', 'Sequences', 'Good grasp of arithmetic and geometric series.']],
      note: 'Doing past questions. Averaging 62% on practice papers.' },
    { id: 4, name: 'Ada N.', level: 'Adult', subject: 'Aptitude test maths', mode: 'Online', since: 'Dec 2026', sessions: 3, attended: 3, next: 'Thu, 10 Dec · 6:00 PM', parent: 'Self', phone: '0905 xxx 7731', progress: 40, flag: 'New',
      topics: [['Percentages', 60], ['Ratios', 35], ['Speed and time', 25]],
      history: [['Tue, 8 Dec', 'Ratios', 'Concept clear, slow on calculation. Practise mental maths.']],
      note: 'Needs speed on percentages and ratios. Bank aptitude test in January.' },
    { id: 5, name: 'Ime Okon', level: 'JSS2', subject: 'Maths', mode: 'Home · Kubwa', since: 'Jul 2026', sessions: 15, attended: 13, next: 'Sat, 19 Dec · 3:00 PM', parent: 'Mr Okon', phone: '0812 xxx 2284', progress: 82, flag: 'Missed 2 lessons',
      topics: [['Fractions', 95], ['Algebra basics', 85], ['Angles', 75], ['Indices', 70]],
      history: [['Sat, 5 Dec', 'Indices', 'Confident. Ready for term exams.'], ['Sat, 28 Nov', 'Angles', 'Missed the lesson. Rescheduled to Monday.']],
      note: 'Confident now. Term exams next week.' },
  ],
}


/* ---------------- delivery: Swift Dispatch Abuja (Logistics & Delivery) ---------------- */
const DELIVERY = {
  listings: [
    { id: 1, title: 'Same-day Bike Delivery, Abuja', sub: 'Dispatch · Bike · Up to 10 kg', photo: 'bag', type: 'Service', price: 2500, duration: 60, views: 612, bookings: 48, status: 'Live' },
    { id: 2, title: 'Car Delivery, Parcels up to 30 kg', sub: 'Dispatch · Car · Up to 30 kg', photo: 'store', type: 'Service', price: 5000, duration: 90, views: 340, bookings: 19, status: 'Live' },
    { id: 3, title: 'Van Moving, 1 to 2 rooms', sub: 'Moving · Van · 2 helpers', photo: 'chair', type: 'Service', price: 45000, duration: 240, views: 201, bookings: 6, status: 'Live' },
    { id: 4, title: 'Weekly Business Deliveries', sub: 'Dispatch · Bike · Contract', photo: 'store', type: 'Service', price: 60000, duration: 0, views: null, bookings: null, status: 'In review' },
  ],
  bookings: [
    { id: 'TCM-26011', buyer: 'Aisha K.', phone: '0803 xxx 4410', title: 'Same-day Bike Delivery, Abuja', photo: 'bag', amount: 2800, when: 'Today · within 2 hrs', how: 'Bike · 6.4 km', status: 'New', note: 'Fragile: a boxed cake. Please keep it flat.', qty: '1 parcel', pickup: 'Garki Area 11, Shop 7', dropoff: 'Gwarinpa, 3rd Avenue', km: 6.4 },
    { id: 'TCM-26009', buyer: 'Olu B.', phone: '0816 xxx 9022', title: 'Car Delivery, Parcels up to 30 kg', photo: 'store', amount: 6500, when: 'Today · 3:00 PM', how: 'Car · 12 km', status: 'New', note: 'Two boxes of shoes, about 18 kg.', qty: '2 boxes', pickup: 'Wuse 2, Aminu Kano Crescent', dropoff: 'Kubwa, Phase 4', km: 12 },
    { id: 'TCM-26004', buyer: 'Ngozi A.', phone: '0905 xxx 3318', title: 'Same-day Bike Delivery, Abuja', photo: 'bag', amount: 2500, when: 'Today · 11:30 AM', how: 'Bike · 4 km', status: 'Confirmed', note: '', qty: '1 envelope', pickup: 'Maitama, Ibrahim Babangida Way', dropoff: 'Jabi Lake Mall', km: 4 },
    { id: 'TCM-25990', buyer: 'Daniel E.', phone: '0701 xxx 7745', title: 'Van Moving, 1 to 2 rooms', photo: 'chair', amount: 45000, when: 'Sat, 5 Dec · 9:00 AM', how: 'Van · 2 helpers', status: 'Completed', note: '', qty: '2 rooms', pickup: 'Lugbe, FHA Estate', dropoff: 'Gwarinpa, 2nd Avenue', km: 24 },
  ],
  // Live board. stage: new | picked | road | done. a = pickup point, b = drop-off point on the sample map (0 to 100).
  jobs: [
    { id: 'TCM-26011', customer: 'Aisha K.', what: '1 parcel · boxed cake', vehicle: 'Bike', from: 'Garki Area 11', to: 'Gwarinpa', km: 6.4, price: 2800, stage: 'new', rider: null, eta: null, a: [22, 62], b: [70, 24], code: '4821' },
    { id: 'TCM-26009', customer: 'Olu B.', what: '2 boxes · shoes, 18 kg', vehicle: 'Car', from: 'Wuse 2', to: 'Kubwa', km: 12, price: 6500, stage: 'new', rider: null, eta: null, a: [40, 48], b: [86, 14], code: '1937' },
    { id: 'TCM-26004', customer: 'Ngozi A.', what: '1 envelope · documents', vehicle: 'Bike', from: 'Maitama', to: 'Jabi Lake Mall', km: 4, price: 2500, stage: 'picked', rider: 'Musa Ibrahim', eta: '15 min', a: [48, 36], b: [58, 52], code: '7260' },
    { id: 'TCM-26001', customer: 'Chef Tola', what: '6 lunch packs · hot food', vehicle: 'Bike', from: 'Wuse Market', to: 'Maitama', km: 5, price: 2600, stage: 'road', rider: 'Emeka Obi', eta: '8 min', a: [36, 56], b: [50, 32], code: '3305' },
    { id: 'TCM-25996', customer: 'Kemi R.', what: '1 box · laptop', vehicle: 'Car', from: 'Garki Area 2', to: 'Asokoro', km: 7, price: 4500, stage: 'done', rider: 'Tunde Alabi', eta: 'Delivered 10:12', a: [26, 66], b: [34, 76], code: '5518' },
  ],
  riders: [
    { id: 1, name: 'Musa Ibrahim', vehicle: 'Bike', phone: '0803 xxx 2210', state: 'On a job', today: 7, rating: 4.9 },
    { id: 2, name: 'Emeka Obi', vehicle: 'Bike', phone: '0816 xxx 3405', state: 'On a job', today: 9, rating: 4.8 },
    { id: 3, name: 'Tunde Alabi', vehicle: 'Car', phone: '0905 xxx 8812', state: 'Available', today: 4, rating: 4.8 },
    { id: 4, name: 'Sani Garba', vehicle: 'Van', phone: '0701 xxx 5530', state: 'Available', today: 1, rating: 4.7 },
    { id: 5, name: 'Peter Eze', vehicle: 'Bike', phone: '0812 xxx 6071', state: 'Offline', today: 0, rating: 4.6 },
  ],
  enquiries: [
    { id: 1, name: 'Aisha K.', about: 'Bike delivery', time: '10:40', unread: true, preview: 'Can you pick up from Garki in the next hour?', thread: [{ me: false, text: 'Can you pick up from Garki in the next hour? It is a cake, so it must stay flat.', time: '10:40 AM' }] },
    { id: 2, name: 'Olu B.', about: 'Car delivery', time: '09:15', unread: true, preview: 'Do you deliver to Kubwa?', thread: [{ me: false, text: 'Do you deliver to Kubwa?', time: '9:15 AM' }, { me: true, text: 'Yes we do. For 12 km the price is ₦6,500.', time: '9:30 AM' }] },
    { id: 3, name: 'Chef Tola', about: 'Weekly deliveries', time: 'Yesterday', unread: false, preview: 'We need 20 deliveries a week for our restaurant.', thread: [{ me: false, text: 'We need about 20 deliveries a week for our restaurant. Can you give a weekly price?', time: 'Yesterday' }] },
  ],
  leads: [
    { id: 'RQ-1501', tag: 'Today', who: 'Chef Tola', area: 'Wuse 2', ago: 'posted 20 min ago', title: 'Rider for 20 food deliveries a week, lunch hours, within Wuse and Maitama', budget: '₦50k – ₦80k / week', sent: '1 of 5 quotes sent', closes: 'Closes in 47h', extra: null },
    { id: 'RQ-1498', tag: 'Today', who: 'Mrs Peters', area: 'Lugbe', ago: 'posted 1 hr ago', title: 'Van to move a 2-bedroom flat from Lugbe to Kubwa this Saturday', budget: '₦40k – ₦60k', sent: '3 of 5 quotes sent', closes: 'Closes in 46h', extra: null },
  ],
  payments: pay([
    { title: 'Car Delivery, Parcels up to 30 kg', ref: 'TCM-26009 · Today', buyer: 'Olu B.', paid: 6500, status: 'Held · awaiting delivery', tone: 'blue' },
    { title: 'Same-day Bike Delivery, Abuja', ref: 'TCM-26011 · Today', buyer: 'Aisha K.', paid: 2800, status: 'Held · awaiting delivery', tone: 'blue' },
    { title: 'Same-day Bike Delivery, Abuja', ref: 'TCM-26004 · Today', buyer: 'Ngozi A.', paid: 2500, status: 'Payout tomorrow', tone: 'amber' },
    { title: 'Van Moving, 1 to 2 rooms', ref: 'TCM-25990 · Sat, 5 Dec', buyer: 'Daniel E.', paid: 45000, status: 'Paid out', tone: 'green' },
  ]),
  reviews: [
    { id: 1, name: 'Ngozi A.', item: 'Same-day Bike Delivery', when: '2 days ago', stars: 5, text: 'Picked up within 15 minutes and the rider sent live updates. My documents arrived in 40 minutes.', reply: '' },
    { id: 2, name: 'Daniel E.', item: 'Van Moving', when: '1 week ago', stars: 5, text: 'Careful with the furniture and nothing was scratched. Helpers were polite.', reply: 'Thank you Daniel! Enjoy the new place.' },
    { id: 3, name: 'Kemi R.', item: 'Car Delivery', when: '3 weeks ago', stars: 4, text: 'Parcel arrived safely but 25 minutes later than promised because of traffic.', reply: 'Sorry about the delay, Kemi. We now add traffic time to quotes.' },
  ],
}

// Live dispatch board and riders for the delivery dashboard (sample data).
export const DELIVERY_STAGES = [['new', 'New'], ['pickedup', 'Picked up'], ['transit', 'On the way'], ['delivered', 'Delivered']]
export const DELIVERY_JOBS = [
  { id: 'TCM-26011', customer: 'Aisha K.', title: 'Boxed cake', from: 'Garki', to: 'Gwarinpa', km: 6.4, vehicle: 'Bike', price: 2800, rider: '', stage: 'new', eta: 'Pickup within 2 hrs', code: '4410', note: 'Fragile. Keep it flat.' },
  { id: 'TCM-26009', customer: 'Olu B.', title: '2 boxes of shoes', from: 'Wuse 2', to: 'Kubwa', km: 12, vehicle: 'Car', price: 6500, rider: '', stage: 'new', eta: 'Pickup 3:00 PM', code: '9022', note: '' },
  { id: 'TCM-26004', customer: 'Ngozi A.', title: 'Documents', from: 'Maitama', to: 'Jabi', km: 4, vehicle: 'Bike', price: 2500, rider: 'Emeka O.', stage: 'transit', eta: 'Arrives in 12 min', code: '3318', note: '' },
  { id: 'TCM-25998', customer: 'Chef Tola', title: '6 lunch packs', from: 'Wuse 2', to: 'Maitama', km: 5.1, vehicle: 'Bike', price: 2600, rider: 'Sani A.', stage: 'pickedup', eta: 'Leaves kitchen now', code: '7745', note: 'Keep upright.' },
  { id: 'TCM-25990', customer: 'Daniel E.', title: '2-room move', from: 'Lugbe', to: 'Gwarinpa', km: 24, vehicle: 'Van', price: 45000, rider: 'Musa T.', stage: 'delivered', eta: 'Delivered 9:48 AM', code: '7745', note: '' },
]
export const DELIVERY_RIDERS = [
  { id: 1, name: 'Emeka O.', vehicle: 'Bike', plate: 'ABJ 482 KD', status: 'On a job', job: 'TCM-26004 · Maitama to Jabi', today: 7, rating: 4.9, phone: '0803 xxx 1182' },
  { id: 2, name: 'Sani A.', vehicle: 'Bike', plate: 'ABJ 117 GW', status: 'On a job', job: 'TCM-25998 · Wuse 2 to Maitama', today: 9, rating: 4.8, phone: '0816 xxx 4421' },
  { id: 3, name: 'Fatima B.', vehicle: 'Bike', plate: 'ABJ 903 KW', status: 'Available', job: '', today: 5, rating: 4.9, phone: '0905 xxx 6630' },
  { id: 4, name: 'Chuka N.', vehicle: 'Car', plate: 'ABC 214 XA', status: 'Available', job: '', today: 3, rating: 4.7, phone: '0701 xxx 2098' },
  { id: 5, name: 'Musa T.', vehicle: 'Van', plate: 'LND 551 AA', status: 'Off duty', job: '', today: 1, rating: 4.8, phone: '0812 xxx 7753' },
]

/* ---------------- the three dashboards ---------------- */
const ALL_NAV = {
  overview: { to: '/vendor', end: true, icon: 'grid' },
  leads: { to: '/vendor/leads', icon: 'pulse', badge: 4 },
  analytics: { to: '/vendor/analytics', icon: 'bars', pro: true },
  listings: { to: '/vendor/listings', end: true, icon: 'box' },
  add: { to: '/vendor/listings/new', icon: 'plus' },
  bookings: { to: '/vendor/bookings', icon: 'calendar', badge: 3 },
  availability: { to: '/vendor/availability', icon: 'clock' },
  portfolio: { to: '/vendor/portfolio', icon: 'eye' },
  students: { to: '/vendor/students', icon: 'store' },
  riders: { to: '/vendor/riders', icon: 'store' },
  enquiries: { to: '/vendor/enquiries', icon: 'chat', badge: 3 },
  earnings: { to: '/vendor/earnings', icon: 'card' },
  reviews: { to: '/vendor/reviews', icon: 'star' },
  settings: { to: '/vendor/settings', icon: 'shield' },
}
const nav = (list) => list.map(([k, label]) => ({ ...ALL_NAV[k], label }))

export const VENDOR_TYPES = {
  products: {
    key: 'products',
    label: 'Seller',
    biz: { slug: 'orbit-gadgets', name: 'Orbit Gadgets', photo: 'phone', category: 'Electronics & Gadgets', about: 'A trusted gadget store offering tested smartphones, audio gear and accessories with clear pricing and after-sales support.' },
    words: { listings: 'My listings', add: 'Add listing', bookings: 'Orders', bookingsEyebrow: 'Order book', bookingsSub: 'Every order from buyers, in one place.', leads: 'Leads', thing: 'listing', confirm: 'Confirm order', done: 'Mark as delivered' },
    nav: nav([['overview', 'Overview'], ['leads', 'Leads'], ['analytics', 'Analytics'], ['listings', 'My listings'], ['add', 'Add listing'], ['bookings', 'Orders'], ['enquiries', 'Enquiries'], ['earnings', 'Earnings'], ['reviews', 'Reviews'], ['settings', 'Profile & plan']]),
    data: { listings: V_LISTINGS, bookings: V_BOOKINGS, enquiries: V_ENQUIRIES, leads: V_LEADS, payments: V_PAYMENTS, reviews: V_REVIEWS },
    stats: [
      { variant: 'blue', label: 'Profile views', value: '1,284', note: '▲ 18% vs last period' },
      { label: 'Enquiries', value: '37', note: '▲ 9 this week', tone: 'up' },
      { label: 'Orders', value: '22', note: '3 awaiting your reply', tone: 'warn' },
      { label: 'Average rating', value: '4.8', note: 'From 24 reviews' },
    ],
    sidePanel: { title: 'Low stock', rows: [['Nova X5 5G Smartphone', '6 left'], ['Pulse Pro Wireless Headphones', '11 left'], ['Nova X3 (Refurbished)', 'Out of stock']], link: ['/vendor/listings', 'Manage stock →'] },
    checklist: ['Verified badge', '6 photos uploaded', 'Opening hours', 'Add 2 more listings'],
    searches: [['iphone alternative', 410], ['5g phone abuja', 322], ['wireless headphones', 268], ['phone shop garki', 190], ['earbuds', 121]],
    topListings: [['Nova X5 5G Smartphone', 1180, 18, 14, '1.2%'], ['Pulse Pro Wireless Headphones', 760, 11, 6, '0.8%'], ['Pulse Mini Earbuds', 330, 5, 2, '0.6%']],
    quoteAttach: [['Pulse Mini Earbuds', '₦38,500 each', 'headphones'], ['Pulse Pro Wireless Headphones', '₦89,000 each', 'headphones']],
    quoteMsg: '10 × Pulse Mini Earbuds in black, each gift-wrapped with a card. Bulk price for 10 (usually ₦38,500 each), with free delivery to Area 1 on Friday.',
    quotePrice: '320000',
    reviewTags: 'sealed boxes, fast replies and after-sales support',
  },
  services: {
    key: 'services',
    label: 'Service provider',
    biz: { slug: 'naya-beauty-studio', name: 'Naya Beauty Studio', photo: 'salon', category: 'Beauty & Salons', about: 'A calm, modern beauty studio for protective styling, natural hair care and occasion makeup, known for gentle hands and punctual service.' },
    words: { listings: 'My services', add: 'Add service', bookings: 'Bookings', bookingsEyebrow: 'Booking book', bookingsSub: 'Every appointment request from clients, in one place.', leads: 'Quote requests', thing: 'service', confirm: 'Confirm booking', done: 'Mark as completed' },
    nav: nav([['overview', 'Overview'], ['leads', 'Quote requests'], ['analytics', 'Analytics'], ['bookings', 'Bookings'], ['availability', 'Availability'], ['listings', 'My services'], ['add', 'Add service'], ['portfolio', 'Portfolio'], ['enquiries', 'Enquiries'], ['earnings', 'Earnings'], ['reviews', 'Reviews'], ['settings', 'Profile & plan']]),
    data: SERVICES,
    stats: [
      { variant: 'blue', label: 'Bookings this week', value: '22', note: '▲ 5 vs last week' },
      { label: 'Quote requests', value: '5', note: '2 new today', tone: 'warn' },
      { label: 'Awaiting your reply', value: '3', note: 'Confirm within 2 hours', tone: 'warn' },
      { label: 'Average rating', value: '4.8', note: 'From 31 reviews' },
    ],
    sidePanel: { title: 'Today’s schedule', rows: [['10:00 AM · Zainab M.', 'Protective styling'], ['2:00 PM · Ifeoma A.', 'Silk press & trim'], ['4:00 PM · Chiamaka O.', 'Natural hair treatment']], link: ['/vendor/availability', 'Change my hours →'] },
    checklist: ['Verified badge', '6 photos uploaded', 'Opening hours', 'Add 3 portfolio photos'],
    searches: [['braids abuja', 388], ['hair salon maitama', 301], ['bridal makeup', 254], ['silk press', 176], ['home service makeup', 112]],
    topListings: [['Protective Styling Appointment', 540, 14, 21, '3.9%'], ['Silk Press & Trim', 310, 9, 12, '3.9%'], ['Bridal Makeup (home visit)', 266, 11, 5, '1.9%']],
    quoteAttach: [['Bridal Makeup (home visit)', '₦85,000 per person', 'store'], ['Protective Styling Appointment', '₦32,000 each', 'salon']],
    quoteMsg: 'Bridal makeup and gele for the bride plus 3 bridesmaids at home on 19 December. I will bring an assistant and arrive 3 hours before you need to leave.',
    quotePrice: '220000',
    reviewTags: 'gentle hands, punctual service and a calm studio',
  },
  teaching: {
    key: 'teaching',
    label: 'Teacher',
    biz: { slug: 'bright-minds-maths', name: 'Bright Minds Maths', photo: 'chair', category: 'Education & Tutoring', about: 'Patient, exam-focused maths lessons for primary, JSS and SS students, at home in Abuja or online. WAEC, JAMB and Common Entrance preparation.' },
    words: { listings: 'My lessons', add: 'Add lesson', bookings: 'Sessions', bookingsEyebrow: 'Session book', bookingsSub: 'Every lesson booking from students and parents, in one place.', leads: 'Student requests', thing: 'lesson', confirm: 'Confirm session', done: 'Mark as taught' },
    nav: nav([['overview', 'Overview'], ['leads', 'Student requests'], ['analytics', 'Analytics'], ['bookings', 'Sessions'], ['students', 'Students'], ['availability', 'Availability'], ['listings', 'My lessons'], ['add', 'Add lesson'], ['enquiries', 'Enquiries'], ['earnings', 'Earnings'], ['reviews', 'Reviews'], ['settings', 'Profile & plan']]),
    data: TEACHING,
    stats: [
      { variant: 'blue', label: 'Sessions this week', value: '14', note: '▲ 3 vs last week' },
      { label: 'Active students', value: '5', note: '1 new this month', tone: 'up' },
      { label: 'Student requests', value: '3', note: '2 new today', tone: 'warn' },
      { label: 'Average rating', value: '4.9', note: 'From 17 reviews' },
    ],
    sidePanel: { title: 'Today’s sessions', rows: [['5:00 PM · Maryam Yusuf', 'JAMB Maths, online'], ['6:30 PM · Ada N.', 'Aptitude maths, online']], link: ['/vendor/students', 'See all students →'] },
    checklist: ['Verified badge', '4 photos uploaded', 'Teaching hours', 'Add your qualifications'],
    searches: [['maths tutor abuja', 355], ['waec maths lesson', 290], ['home lesson gwarinpa', 201], ['jamb maths', 177], ['online maths teacher', 103]],
    topListings: [['Maths Home Lesson, JSS1 to SS3', 402, 12, 18, '4.5%'], ['WAEC Maths Crash Course (online)', 355, 9, 9, '2.5%'], ['JAMB Maths Prep, small group', 247, 6, 6, '2.4%']],
    quoteAttach: [['WAEC Maths Crash Course (online)', '₦12,000 per session', 'chair'], ['Maths Home Lesson, JSS1 to SS3', '₦6,000 per hour', 'chair']],
    quoteMsg: 'Two evening lessons a week at your home in Gwarinpa, 1 hour each, from the first week of January until WAEC. Past questions and a progress note after every lesson.',
    quotePrice: '48000',
    reviewTags: 'clear explanations, progress notes and patience',
  },
}
// Logistics & Delivery uses the service dashboard with delivery wording, pickup and drop-off on each job,
// distance pricing, and an "Available now" switch instead of appointment hours.
VENDOR_TYPES.delivery = {
  ...VENDOR_TYPES.services,
  key: 'delivery',
  label: 'Delivery provider',
  biz: { slug: 'swift-dispatch-abuja', name: 'Swift Dispatch Abuja', photo: 'store', category: 'Logistics & Delivery', about: 'Fast, careful dispatch and moving across Abuja by bike, car and van, with live updates on every job.' },
  words: { listings: 'My delivery services', add: 'Add service', bookings: 'Deliveries', bookingsEyebrow: 'Delivery book', bookingsSub: 'Every delivery job from customers, in one place.', leads: 'Quote requests', thing: 'service', confirm: 'Accept job', done: 'Mark as delivered' },
  nav: nav([['overview', 'Dispatch board'], ['bookings', 'Deliveries'], ['riders', 'Riders'], ['leads', 'Quote requests'], ['analytics', 'Analytics'], ['availability', 'Availability & pricing'], ['listings', 'My delivery services'], ['add', 'Add service'], ['enquiries', 'Enquiries'], ['earnings', 'Earnings'], ['reviews', 'Reviews'], ['settings', 'Profile & plan']]),
  data: DELIVERY,
  stats: [
    { variant: 'blue', label: 'Deliveries this week', value: '73', note: '▲ 11 vs last week' },
    { label: 'New jobs', value: '2', note: 'Accept within 10 minutes', tone: 'warn' },
    { label: 'Average delivery time', value: '38 min', note: 'Last 30 days' },
    { label: 'Average rating', value: '4.8', note: 'From 52 reviews' },
  ],
  sidePanel: { title: 'On the road today', rows: [['Aisha K. · Garki to Gwarinpa', 'Bike · 6.4 km · new'], ['Olu B. · Wuse 2 to Kubwa', 'Car · 12 km · new'], ['Ngozi A. · Maitama to Jabi', 'Bike · 4 km · confirmed']], link: ['/vendor/bookings', 'See all deliveries →'] },
  checklist: ['Verified badge', '4 photos uploaded', 'Zones and prices set', 'Add your vehicle photos'],
  searches: [['dispatch rider abuja', 420], ['same day delivery', 331], ['van for moving', 214], ['courier garki', 150], ['bike delivery wuse', 118]],
  topListings: [['Same-day Bike Delivery, Abuja', 612, 30, 48, '7.8%'], ['Car Delivery, Parcels up to 30 kg', 340, 14, 19, '5.6%'], ['Van Moving, 1 to 2 rooms', 201, 9, 6, '3.0%']],
  quoteAttach: [['Same-day Bike Delivery, Abuja', '₦2,500 base + per km', 'bag'], ['Van Moving, 1 to 2 rooms', '₦45,000 per job', 'chair']],
  quoteMsg: '20 lunch deliveries a week inside Wuse and Maitama, picked up from your kitchen between 11:30 and 1:30. One rider assigned, with a weekly invoice.',
  quotePrice: '65000',
  reviewTags: 'fast pickups, live updates and careful handling',
}
// "Both" is the seller dashboard plus the booking tools from the services dashboard.
VENDOR_TYPES.both = {
  ...VENDOR_TYPES.products,
  key: 'both',
  label: 'Seller & service provider',
  words: { ...VENDOR_TYPES.products.words, bookings: 'Orders & bookings', bookingsEyebrow: 'Booking book', bookingsSub: 'Every product and service request from buyers, in one place.', thing: 'listing', confirm: 'Confirm', done: 'Mark as completed' },
  nav: nav([['overview', 'Overview'], ['leads', 'Leads'], ['analytics', 'Analytics'], ['listings', 'My listings'], ['add', 'Add listing'], ['bookings', 'Orders & bookings'], ['availability', 'Availability'], ['portfolio', 'Portfolio'], ['enquiries', 'Enquiries'], ['earnings', 'Earnings'], ['reviews', 'Reviews'], ['settings', 'Profile & plan']]),
}

export const typeOf = (key) => VENDOR_TYPES[key] || VENDOR_TYPES.products
export const LOGISTICS = 'Logistics & Delivery'

/* ---------------- listing form: who sees what ---------------- */
export const PRODUCT_CATEGORIES = ['Electronics & Gadgets', 'Fashion & Clothing', 'Food & Restaurants', 'Health & Pharmacy']
export const SERVICE_CATEGORIES_LIST = ['Auto & Car Services', 'Beauty & Salons', 'Events & Entertainment', 'Food & Restaurants', 'Home Services', 'Logistics & Delivery']
export const TEACHING_CATEGORIES = ['Education & Tutoring']

// The category decides the extra fields. In the backend each category stores this list
// and each listing stores the answers, so a new category needs no new code.
export const CATEGORY_FIELDS = {
  'Electronics & Gadgets': [{ k: 'condition', label: 'Condition', options: ['New (sealed)', 'Used', 'Refurbished'] }, { k: 'warranty', label: 'Warranty', placeholder: 'e.g. 6 months' }],
  'Fashion & Clothing': [{ k: 'sizes', label: 'Sizes', placeholder: 'S, M, L, XL' }, { k: 'colours', label: 'Colours', placeholder: 'Black, Wine, Cream' }],
  'Food & Restaurants': [{ k: 'prep', label: 'Preparation time (minutes)', placeholder: '30' }, { k: 'delivery', label: 'Delivery', options: ['Delivery and pickup', 'Pickup only', 'Delivery only'] }],
  'Health & Pharmacy': [{ k: 'prescription', label: 'Needs a prescription?', options: ['No', 'Yes'] }, { k: 'expiry', label: 'Expiry date', placeholder: 'e.g. Dec 2027' }],
  'Beauty & Salons': [{ k: 'where', label: 'Where', options: ['At the studio', 'Home visit', 'Both'] }, { k: 'products', label: 'Products used', placeholder: 'e.g. sulphate-free, vegan' }],
  'Home Services': [{ k: 'callout', label: 'Call-out area', placeholder: 'e.g. Garki, Wuse, Maitama' }, { k: 'materials', label: 'Materials', options: ['I bring materials', 'Client buys materials', 'Either'] }],
  'Auto & Car Services': [{ k: 'where', label: 'Where', options: ['At my workshop', 'I come to you', 'Both'] }, { k: 'cars', label: 'Cars covered', placeholder: 'e.g. Toyota, Honda, Lexus' }],
  'Events & Entertainment': [{ k: 'guests', label: 'Guests covered', placeholder: 'e.g. up to 200' }, { k: 'travel', label: 'Travel', options: ['Within Abuja', 'Anywhere in Nigeria'] }, { k: 'deposit', label: 'Deposit to hold a date', options: ['30%', '50%', 'Full payment'] }],
  'Logistics & Delivery': [{ k: 'vehicle', label: 'Vehicle', options: ['Bike', 'Car', 'Van', 'Truck'] }, { k: 'zones', label: 'Zones served', placeholder: 'e.g. all of Abuja' }],
  'Education & Tutoring': [
    { k: 'subject', label: 'Subject', placeholder: 'e.g. Mathematics' },
    { k: 'level', label: 'Level', options: ['Primary', 'JSS', 'SS', 'University', 'Adult'] },
    { k: 'mode', label: 'How you teach', options: ['In person (home lesson)', 'Online', 'Both'] },
    { k: 'group', label: 'Group size', options: ['One to one', 'Small group (2 to 5)', 'Class (6 or more)'] },
  ],
}

/* ---------------- availability and portfolio samples ---------------- */
export const WEEK_DEFAULT = [
  { d: 'Monday', on: true, from: '09:00', to: '18:00' },
  { d: 'Tuesday', on: true, from: '09:00', to: '18:00' },
  { d: 'Wednesday', on: true, from: '09:00', to: '18:00' },
  { d: 'Thursday', on: true, from: '09:00', to: '18:00' },
  { d: 'Friday', on: true, from: '09:00', to: '16:00' },
  { d: 'Saturday', on: true, from: '08:00', to: '14:00' },
  { d: 'Sunday', on: false, from: '10:00', to: '14:00' },
]
export const PORTFOLIO_SAMPLE = {
  services: [['Knotless braids', 'salon'], ['Bridal makeup, Jabi', 'store'], ['Silk press', 'salon'], ['Natural hair treatment', 'salon'], ['Gele and makeup', 'store'], ['Studio set up', 'chair']],
  both: [['Studio work', 'salon'], ['Store display', 'store'], ['Event set up', 'eventhall']],
  products: [],
  teaching: [],
}

// Delivery areas (a rough schematic of Abuja, not to scale), price rules and the quote used by customers and riders.
export const DELIVERY_PLACES = { Garki: [215, 175], 'Wuse 2': [175, 120], Maitama: [225, 90], Jabi: [135, 95], Gwarinpa: [70, 70], Kubwa: [55, 25], Lugbe: [290, 235] }
export const DELIVERY_RATES = [{ v: 'Bike', base: 1500, km: 150, min: 2500 }, { v: 'Car', base: 3000, km: 250, min: 5000 }, { v: 'Van', base: 20000, km: 800, min: 30000 }]
export function deliveryKm(from, to) {
  const [x1, y1] = DELIVERY_PLACES[from]; const [x2, y2] = DELIVERY_PLACES[to]
  return Math.max(1.5, Math.round(Math.hypot(x2 - x1, y2 - y1) * 0.05 * 10) / 10)
}
export function deliveryPrice(km, vehicle, rates = DELIVERY_RATES) {
  const r = rates.find((x) => x.v === vehicle) || rates[0]
  return Math.round(Math.max(r.min, r.base + km * r.km) / 100) * 100
}
