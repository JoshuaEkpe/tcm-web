import { Routes, Route } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import Home from './pages/Home'
import Search from './pages/Search'
import Products from './pages/Products'
import Services from './pages/Services'
import VerifiedBusinesses from './pages/VerifiedBusinesses'
import HowItWorks from './pages/HowItWorks'
import { SignIn, SignUp, ForgotPassword, ResetPassword, VerifyPhone } from './pages/Auth'
import Category from './pages/Category'
import Help from './pages/Help'
import Legal from './pages/Legal'
import Pricing from './pages/Pricing'
import WriteReview from './pages/WriteReview'
import ServiceBooking from './pages/ServiceBooking'
import ListingDetail from './pages/ListingDetail'
import BusinessProfile from './pages/BusinessProfile'
import Deals from './pages/Deals'
import RegisterBusiness from './pages/RegisterBusiness'
import NotFound from './pages/NotFound'
import { DashLayout } from './components/Dash'
import { VendorOverview, VendorListings, VendorAddListing } from './pages/vendor/VendorHome'
import { VendorBookings, VendorEnquiries, VendorPaymentLink } from './pages/vendor/VendorB'
import { VendorLeads, VendorLeadAlerts, VendorSendQuote } from './pages/vendor/VendorC'
import { VendorEarnings, VendorAnalytics, VendorReviews, VendorSettings, VendorUpgrade } from './pages/vendor/VendorD'
import { ApplicationSubmitted, VendorLive, VendorChanges } from './pages/vendor/VendorStatus'
import { AdminLogin, AdminOverview, AdminApprovals, AdminReview } from './pages/admin/AdminA'
import { AdminBusinesses, AdminListings, AdminCategories, AdminDisputes, AdminReports, AdminRequests } from './pages/admin/AdminB'
import { PostRequest, RequestQuotes, BuyerAccount, AccountSettings, Notifications, WhatsAppMessages, Saved, MyReviews } from './pages/Buyer'
import { Checkout, PaymentResult, BookingConfirmed, BookingDetail, ConfirmReceipt, OpenDispute } from './pages/Orders'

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
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/listing/:slug" element={<ListingDetail />} />
        <Route path="/business/:slug" element={<BusinessProfile />} />
        <Route path="/deals" element={<Deals />} />
        <Route path="/vendor/apply" element={<RegisterBusiness />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-phone" element={<VerifyPhone />} />
        <Route path="/category/:slug" element={<Category />} />
        <Route path="/help" element={<Help />} />
        <Route path="/terms" element={<Legal doc="terms" />} />
        <Route path="/privacy" element={<Legal doc="privacy" />} />
        <Route path="/review-policy" element={<Legal doc="review-policy" />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/review/:slug" element={<WriteReview />} />
        <Route path="/book/:slug" element={<ServiceBooking />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/checkout/:slug" element={<Checkout />} />
        <Route path="/payment/success/:slug" element={<PaymentResult ok />} />
        <Route path="/payment/failed/:slug" element={<PaymentResult />} />
        <Route path="/booking/confirmed/:slug" element={<BookingConfirmed />} />
        <Route path="/bookings/:ref" element={<BookingDetail />} />
        <Route path="/orders/:ref/confirm" element={<ConfirmReceipt />} />
        <Route path="/orders/:ref/dispute" element={<OpenDispute />} />
        <Route path="/request" element={<PostRequest />} />
        <Route path="/request/quotes" element={<RequestQuotes />} />
        <Route path="/account" element={<BuyerAccount />} />
        <Route path="/account/settings" element={<AccountSettings />} />
        <Route path="/account/notifications" element={<Notifications />} />
        <Route path="/whatsapp-messages" element={<WhatsAppMessages />} />
        <Route path="/application-submitted" element={<ApplicationSubmitted />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/account/reviews" element={<MyReviews />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="/vendor" element={<DashLayout kind="vendor" />}>
        <Route index element={<VendorOverview />} />
        <Route path="listings" element={<VendorListings />} />
        <Route path="listings/new" element={<VendorAddListing />} />
        <Route path="bookings" element={<VendorBookings />} />
        <Route path="enquiries" element={<VendorEnquiries />} />
        <Route path="enquiries/:id/payment-link" element={<VendorPaymentLink />} />
        <Route path="leads" element={<VendorLeads />} />
        <Route path="leads/alerts" element={<VendorLeadAlerts />} />
        <Route path="leads/:id" element={<VendorSendQuote />} />
        <Route path="earnings" element={<VendorEarnings />} />
        <Route path="analytics" element={<VendorAnalytics />} />
        <Route path="reviews" element={<VendorReviews />} />
        <Route path="settings" element={<VendorSettings />} />
        <Route path="upgrade" element={<VendorUpgrade />} />
        <Route path="welcome" element={<VendorLive />} />
        <Route path="changes-requested" element={<VendorChanges />} />
      </Route>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<DashLayout kind="admin" />}>
        <Route index element={<AdminOverview />} />
        <Route path="approvals" element={<AdminApprovals />} />
        <Route path="approvals/:id" element={<AdminReview />} />
        <Route path="businesses" element={<AdminBusinesses />} />
        <Route path="listings" element={<AdminListings />} />
        <Route path="requests" element={<AdminRequests />} />
        <Route path="disputes" element={<AdminDisputes />} />
        <Route path="reviews" element={<AdminReports />} />
        <Route path="categories" element={<AdminCategories />} />
      </Route>
    </Routes>
  )
}
