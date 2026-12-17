import { Routes, Route } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import Home from './pages/Home'
import Search from './pages/Search'
import Products from './pages/Products'
import Services from './pages/Services'
import VerifiedBusinesses from './pages/VerifiedBusinesses'
import HowItWorks from './pages/HowItWorks'
import ComingSoon from './pages/ComingSoon'
import { SignIn, SignUp } from './pages/Auth'
import NotFound from './pages/NotFound'

// Pages that are designed but not built yet. Each one gets the "coming soon" screen.
const COMING_SOON = [
  { path: '/vendor', title: 'The vendor dashboard' },
  { path: '/vendor/apply', title: 'Vendor listing' },
  { path: '/request', title: 'Request a quote' },
  { path: '/pricing', title: 'Plans & pricing' },
  { path: '/help', title: 'The help centre' },
  { path: '/terms', title: 'Terms' },
  { path: '/privacy', title: 'Privacy' },
  { path: '/account', title: 'Your account' },
  { path: '/saved', title: 'Saved items' },
  { path: '/admin', title: 'The admin portal' },
  { path: '/listing/:slug', title: 'Listing details' },
]

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/products" element={<Products />} />
        <Route path="/services" element={<Services />} />
        <Route path="/verified-businesses" element={<VerifiedBusinesses />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        {COMING_SOON.map((page) => (
          <Route key={page.path} path={page.path} element={<ComingSoon title={page.title} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
