import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import UserLayout from '../layouts/UserLayout';
import AdminLayout from '../layouts/AdminLayout';
import ProtectedRoute from './ProtectedRoute';
import LoadingSpinner from '../components/common/LoadingSpinner';

const HomePage = lazy(() => import('../pages/public/HomePage'));
const AboutPage = lazy(() => import('../pages/public/AboutPage'));
const ProgramsPage = lazy(() => import('../pages/public/ProgramsPage'));
const ProgramDetailPage = lazy(() => import('../pages/public/ProgramDetailPage'));
const MembershipPage = lazy(() => import('../pages/public/MembershipPage'));
const ContactPage = lazy(() => import('../pages/public/ContactPage'));
const LegalPolicyPage = lazy(() => import('../pages/legal/LegalPolicyPage'));

const LoginPage = lazy(() => import('../pages/auth/LoginPage'));
const SignupPage = lazy(() => import('../pages/auth/SignupPage'));
const ForgotPasswordPage = lazy(() => import('../pages/auth/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('../pages/auth/ResetPasswordPage'));

const CheckoutPage = lazy(() => import('../pages/purchase/CheckoutPage'));
const PaymentSuccessPage = lazy(() => import('../pages/purchase/PaymentSuccessPage'));
const PaymentFailedPage = lazy(() => import('../pages/purchase/PaymentFailedPage'));
const PaymentPendingPage = lazy(() => import('../pages/purchase/PaymentPendingPage'));

const DashboardOverviewPage = lazy(() => import('../pages/user/DashboardOverviewPage'));
const MyMembershipPage = lazy(() => import('../pages/user/MyMembershipPage'));
const PaymentHistoryPage = lazy(() => import('../pages/user/PaymentHistoryPage'));
const MyProfilePage = lazy(() => import('../pages/user/MyProfilePage'));
const UserSettingsPage = lazy(() => import('../pages/user/UserSettingsPage'));

const AdminOverviewPage = lazy(() => import('../pages/admin/AdminOverviewPage'));
const AdminMembersPage = lazy(() => import('../pages/admin/AdminMembersPage'));
const AdminMemberDetailPage = lazy(() => import('../pages/admin/AdminMemberDetailPage'));
const AdminPlansPage = lazy(() => import('../pages/admin/AdminPlansPage'));
const AdminTransactionsPage = lazy(() => import('../pages/admin/AdminTransactionsPage'));
const AdminSettingsPage = lazy(() => import('../pages/admin/AdminSettingsPage'));

const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

function RouteFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-surface">
      <LoadingSpinner size="lg" />
    </div>
  );
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          {/* Public & Legal Website */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/programs" element={<ProgramsPage />} />
            <Route path="/programs/:slug" element={<ProgramDetailPage />} />
            <Route path="/membership" element={<MembershipPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<LegalPolicyPage policyId="privacy-policy" />} />
            <Route path="/terms" element={<LegalPolicyPage policyId="terms" />} />
            <Route
              path="/membership-policy"
              element={<LegalPolicyPage policyId="membership-policy" />}
            />
            <Route path="/refund-policy" element={<LegalPolicyPage policyId="refund-policy" />} />

            {/* Purchase Flow (Protected Member Routes inside Public Chrome) */}
            <Route element={<ProtectedRoute />}>
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/payment/success" element={<PaymentSuccessPage />} />
              <Route path="/payment/failed" element={<PaymentFailedPage />} />
              <Route path="/payment/pending" element={<PaymentPendingPage />} />
            </Route>
          </Route>

          {/* Auth Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          {/* Member Dashboard Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<UserLayout />}>
              <Route index element={<DashboardOverviewPage />} />
              <Route path="membership" element={<MyMembershipPage />} />
              <Route path="payments" element={<PaymentHistoryPage />} />
              <Route path="profile" element={<MyProfilePage />} />
              <Route path="settings" element={<UserSettingsPage />} />
            </Route>
          </Route>

          {/* Admin Portal Routes */}
          <Route element={<ProtectedRoute requireAdmin />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminOverviewPage />} />
              <Route path="members" element={<AdminMembersPage />} />
              <Route path="members/:id" element={<AdminMemberDetailPage />} />
              <Route path="plans" element={<AdminPlansPage />} />
              <Route path="transactions" element={<AdminTransactionsPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
