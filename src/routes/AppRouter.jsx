import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GuestRoute, ProtectedRoute, RoleRoute } from './guards';
import { ROUTES, ROLES } from '@constants';
import { useAuthInit } from '@hooks/useAuth';
import PageLoader from '@components/ui/PageLoader';

// Layouts
import PublicLayout from '@layouts/PublicLayout';
import AuthLayout from '@layouts/AuthLayout';
import DashboardLayout from '@layouts/DashboardLayout';

// Lazy pages
const LandingPage        = lazy(() => import('@pages/LandingPage'));
const LoginPage          = lazy(() => import('@pages/auth/LoginPage'));
const RegisterPage       = lazy(() => import('@pages/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('@pages/auth/ForgotPasswordPage'));
const DonorDashboard     = lazy(() => import('@pages/donor/DonorDashboard'));
const NGODashboard       = lazy(() => import('@pages/ngo/NGODashboard'));
const VolunteerDashboard = lazy(() => import('@pages/volunteer/VolunteerDashboard'));
const AdminDashboard     = lazy(() => import('@pages/admin/AdminDashboard'));
const ProfilePage        = lazy(() => import('@pages/ProfilePage'));
const NotificationsPage  = lazy(() => import('@pages/NotificationsPage'));
const AnalyticsPage      = lazy(() => import('@pages/AnalyticsPage'));
const UnauthorizedPage   = lazy(() => import('@pages/UnauthorizedPage'));

const AppRouter = () => {
  useAuthInit(); // Initialize Firebase auth listener

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public */}
          <Route element={<PublicLayout />}>
            <Route path={ROUTES.HOME} element={<LandingPage />} />
          </Route>

          {/* Auth (guest only) */}
          <Route element={<GuestRoute />}>
            <Route element={<AuthLayout />}>
              <Route path={ROUTES.LOGIN}           element={<LoginPage />} />
              <Route path={ROUTES.REGISTER}        element={<RegisterPage />} />
              <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
            </Route>
          </Route>

          {/* Protected shared routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path={ROUTES.PROFILE}       element={<ProfilePage />} />
              <Route path={ROUTES.NOTIFICATIONS} element={<NotificationsPage />} />
              <Route path={ROUTES.ANALYTICS}     element={<AnalyticsPage />} />
            </Route>
          </Route>

          {/* Donor */}
          <Route element={<RoleRoute allowedRoles={[ROLES.DONOR]} />}>
            <Route element={<DashboardLayout />}>
              <Route path={`${ROUTES.DONOR_DASHBOARD}/*`} element={<DonorDashboard />} />
            </Route>
          </Route>

          {/* NGO */}
          <Route element={<RoleRoute allowedRoles={[ROLES.NGO]} />}>
            <Route element={<DashboardLayout />}>
              <Route path={`${ROUTES.NGO_DASHBOARD}/*`} element={<NGODashboard />} />
            </Route>
          </Route>

          {/* Volunteer */}
          <Route element={<RoleRoute allowedRoles={[ROLES.VOLUNTEER]} />}>
            <Route element={<DashboardLayout />}>
              <Route path={`${ROUTES.VOLUNTEER_DASHBOARD}/*`} element={<VolunteerDashboard />} />
            </Route>
          </Route>

          {/* Admin */}
          <Route element={<RoleRoute allowedRoles={[ROLES.ADMIN]} />}>
            <Route element={<DashboardLayout />}>
              <Route path={`${ROUTES.ADMIN_DASHBOARD}/*`} element={<AdminDashboard />} />
            </Route>
          </Route>

          {/* Misc */}
          <Route path={ROUTES.UNAUTHORIZED} element={<UnauthorizedPage />} />
          <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRouter;
