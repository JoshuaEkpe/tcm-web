import { Routes, Route } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import Home from './pages/Home'
import Search from './pages/Search'
import Products from './pages/Products'
import Services from './pages/Services'
import VerifiedBusinesses from './pages/VerifiedBusinesses'
import HowItWorks from './pages/HowItWorks'
import { SignIn, SignUp, ForgotPassword, ResetPassword, VerifyAccount, FinishProfile } from './pages/Auth'
import Category from './pages/Category'
import Help from './pages/Help'
import Legal from './pages/Legal'
import Pricing from './pages/Pricing'
import WriteReview from './pages/WriteReview'
import ServiceBooking from './pages/ServiceBooking'
import LessonBooking from './pages/LessonBooking'
import LessonHome from './pages/LessonHome'
import DeliveryBooking from './pages/DeliveryBooking'
import DeliveryTrack from './pages/DeliveryTrack'
import ListingDetail from './pages/ListingDetail'
import BusinessProfile from './pages/BusinessProfile'
import Deals from './pages/Deals'
import RegisterBusiness from './pages/RegisterBusiness'
import { RequireAuth } from './auth/AuthContext'
import NotFound from './pages/NotFound'
import { DashLayout } from './components/Dash'
import { VendorOverview, VendorListings, VendorAddListing } from './pages/vendor/VendorHome'
import { VendorBookings, VendorEnquiries, VendorPaymentLink } from './pages/vendor/VendorB'
import { VendorLeads, VendorLeadAlerts, VendorSendQuote } from './pages/vendor/VendorC'
import { VendorRiders } from './pages/vendor/VendorF'
import { VendorAvailability, VendorPortfolio, VendorStudents } from './pages/vendor/VendorE'
import { VendorEarnings, VendorAnalytics, VendorReviews, VendorSettings, VendorUpgrade } from './pages/vendor/VendorD'
import { ApplicationSubmitted, VendorLive, VendorChanges } from './pages/vendor/VendorStatus'
import { AdminLogin, AdminOverview, AdminApprovals, AdminReview } from './pages/admin/AdminA'
import { AdminFinance, AdminPremium, AdminTeam, AdminInvite } from './pages/admin/AdminC'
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
        <Route path="/vendor/apply" element={<RequireAuth role="vendor"><RegisterBusiness /></RequireAuth>} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify" element={<VerifyAccount />} />
        <Route path="/verify-phone" element={<VerifyAccount />} />
        <Route path="/finish-profile" element={<FinishProfile />} />
        <Route path="/category/:slug" element={<Category />} />
        <Route path="/help" element={<Help />} />
        <Route path="/terms" element={<Legal doc="terms" />} />
        <Route path="/privacy" element={<Legal doc="privacy" />} />
        <Route path="/review-policy" element={<Legal doc="review-policy" />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/review/:slug" element={<RequireAuth><WriteReview /></RequireAuth>} />
        <Route path="/book-lesson/:slug" element={<RequireAuth><LessonBooking /></RequireAuth>} />
        <Route path="/book/:slug" element={<RequireAuth><ServiceBooking /></RequireAuth>} />
        <Route path="/checkout" element={<RequireAuth><Checkout /></RequireAuth>} />
        <Route path="/checkout/:slug" element={<RequireAuth><Checkout /></RequireAuth>} />
        <Route path="/payment/success/:slug" element={<RequireAuth><PaymentResult ok /></RequireAuth>} />
        <Route path="/payment/failed/:slug" element={<RequireAuth><PaymentResult /></RequireAuth>} />
        <Route path="/booking/confirmed/:slug" element={<RequireAuth><BookingConfirmed /></RequireAuth>} />
        <Route path="/bookings/:ref" element={<RequireAuth><BookingDetail /></RequireAuth>} />
        <Route path="/orders/:ref/confirm" element={<RequireAuth><ConfirmReceipt /></RequireAuth>} />
        <Route path="/orders/:ref/dispute" element={<RequireAuth><OpenDispute /></RequireAuth>} />
        <Route path="/request" element={<RequireAuth><PostRequest /></RequireAuth>} />
        <Route path="/request/quotes" element={<RequireAuth><RequestQuotes /></RequireAuth>} />
        <Route path="/book-delivery/:slug" element={<RequireAuth><DeliveryBooking /></RequireAuth>} />
        <Route path="/account/deliveries/:ref" element={<RequireAuth><DeliveryTrack /></RequireAuth>} />
        <Route path="/account/lessons/:ref" element={<RequireAuth><LessonHome /></RequireAuth>} />
        <Route path="/account" element={<RequireAuth><BuyerAccount /></RequireAuth>} />
        <Route path="/account/settings" element={<RequireAuth><AccountSettings /></RequireAuth>} />
        <Route path="/account/notifications" element={<RequireAuth><Notifications /></RequireAuth>} />
        <Route path="/whatsapp-messages" element={<WhatsAppMessages />} />
        <Route path="/application-submitted" element={<ApplicationSubmitted />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/saved" element={<RequireAuth><Saved /></RequireAuth>} />
        <Route path="/account/reviews" element={<RequireAuth><MyReviews /></RequireAuth>} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="/vendor" element={<RequireAuth role="vendor" applied><DashLayout kind="vendor" /></RequireAuth>}>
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
        <Route path="availability" element={<VendorAvailability />} />
        <Route path="portfolio" element={<VendorPortfolio />} />
        <Route path="students" element={<VendorStudents />} />
        <Route path="riders" element={<VendorRiders />} />
        <Route path="settings" element={<VendorSettings />} />
        <Route path="upgrade" element={<VendorUpgrade />} />
        <Route path="welcome" element={<VendorLive />} />
        <Route path="changes-requested" element={<VendorChanges />} />
      </Route>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/invite/:id" element={<AdminInvite />} />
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
        <Route path="finance" element={<AdminFinance />} />
        <Route path="premium" element={<AdminPremium />} />
        <Route path="team" element={<AdminTeam />} />
      </Route>
    </Routes>
  )
}
