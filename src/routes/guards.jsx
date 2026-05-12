import React, { lazy, Suspense } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@hooks/useAuth';
import { ROLES, ROUTES } from '@constants';
import PageLoader from '@components/ui/PageLoader';

// ── Route Guards ────────────────────────────────────────────────

/** Redirects authenticated users away from guest-only pages */
export const GuestRoute = () => {
  const { isAuthenticated, loading, userData } = useAuth();
  if (loading) return <PageLoader />;
  if (isAuthenticated && userData) {
    const dashboardMap = {
      [ROLES.DONOR]: ROUTES.DONOR_DASHBOARD,
      [ROLES.NGO]: ROUTES.NGO_DASHBOARD,
      [ROLES.VOLUNTEER]: ROUTES.VOLUNTEER_DASHBOARD,
      [ROLES.ADMIN]: ROUTES.ADMIN_DASHBOARD,
    };
    return <Navigate to={dashboardMap[userData.role] || ROUTES.HOME} replace />;
  }
  return <Outlet />;
};

/** Requires authentication */
export const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <PageLoader />;
  if (!isAuthenticated) return <Navigate to={ROUTES.LOGIN} replace />;
  return <Outlet />;
};

/** Requires specific role(s) */
export const RoleRoute = ({ allowedRoles }) => {
  const { isAuthenticated, loading, role } = useAuth();
  if (loading) return <PageLoader />;
  if (!isAuthenticated) return <Navigate to={ROUTES.LOGIN} replace />;
  if (!allowedRoles.includes(role)) return <Navigate to={ROUTES.UNAUTHORIZED} replace />;
  return <Outlet />;
};
