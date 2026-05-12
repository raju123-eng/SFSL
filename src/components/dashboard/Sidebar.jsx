import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@hooks/useAuth';
import { logout } from '@services/authService';
import { clearAuth } from '@redux/slices/authSlice';
import { selectSidebarOpen, selectSidebarCollapsed, setSidebarOpen } from '@redux/slices/uiSlice';
import { ROLES, ROUTES } from '@constants';
import toast from 'react-hot-toast';

// ── Nav config per role ─────────────────────────────────────────
const navConfig = {
  [ROLES.DONOR]: [
    { label: 'Dashboard',    path: ROUTES.DONOR_DASHBOARD,    icon: '🏠' },
    { label: 'Donate Food',  path: `${ROUTES.DONOR_DASHBOARD}/donate`, icon: '🍱' },
    { label: 'My Donations', path: `${ROUTES.DONOR_DASHBOARD}/history`, icon: '📋' },
  ],
  [ROLES.NGO]: [
    { label: 'Dashboard',   path: ROUTES.NGO_DASHBOARD,           icon: '🏠' },
    { label: 'Browse Map',  path: `${ROUTES.NGO_DASHBOARD}/map`,  icon: '🗺️' },
    { label: 'Claimed',     path: `${ROUTES.NGO_DASHBOARD}/claimed`, icon: '✅' },
    { label: 'Volunteers',  path: `${ROUTES.NGO_DASHBOARD}/volunteers`, icon: '👥' },
  ],
  [ROLES.VOLUNTEER]: [
    { label: 'Dashboard',  path: ROUTES.VOLUNTEER_DASHBOARD,           icon: '🏠' },
    { label: 'My Tasks',   path: `${ROUTES.VOLUNTEER_DASHBOARD}/tasks`, icon: '📦' },
    { label: 'History',    path: `${ROUTES.VOLUNTEER_DASHBOARD}/history`, icon: '🕐' },
  ],
  [ROLES.ADMIN]: [
    { label: 'Dashboard',    path: ROUTES.ADMIN_DASHBOARD,             icon: '🏠' },
    { label: 'Users',        path: `${ROUTES.ADMIN_DASHBOARD}/users`,  icon: '👤' },
    { label: 'Donations',    path: `${ROUTES.ADMIN_DASHBOARD}/donations`, icon: '🍱' },
    { label: 'NGO Verify',   path: `${ROUTES.ADMIN_DASHBOARD}/verify`, icon: '🔍' },
    { label: 'Analytics',    path: ROUTES.ANALYTICS,                   icon: '📊' },
  ],
};

const sharedNav = [
  { label: 'Notifications', path: ROUTES.NOTIFICATIONS, icon: '🔔' },
  { label: 'Profile',       path: ROUTES.PROFILE,       icon: '⚙️' },
];

const roleBadgeColor = {
  [ROLES.DONOR]:     'bg-accent-500',
  [ROLES.NGO]:       'bg-blue-500',
  [ROLES.VOLUNTEER]: 'bg-purple-500',
  [ROLES.ADMIN]:     'bg-red-500',
};

const Sidebar = () => {
  const dispatch   = useDispatch();
  const navigate   = useNavigate();
  const { userData } = useAuth();
  const sidebarOpen = useSelector(selectSidebarOpen);
  const role = userData?.role;

  const navItems = [...(navConfig[role] || []), ...sharedNav];

  const handleLogout = async () => {
    try {
      await logout();
      dispatch(clearAuth());
      navigate(ROUTES.LOGIN);
      toast.success('Signed out successfully');
    } catch {
      toast.error('Failed to sign out');
    }
  };

  return (
    <>
      {/* Desktop sidebar */}
      <aside className={`
        hidden lg:flex flex-col w-64 shrink-0
        bg-white dark:bg-dark-900 border-r border-dark-100 dark:border-dark-800
        transition-all duration-300 h-full
      `}>
        <SidebarContent
          userData={userData}
          navItems={navItems}
          role={role}
          roleBadgeColor={roleBadgeColor}
          onLogout={handleLogout}
        />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            className="fixed left-0 top-0 h-full w-64 z-30 lg:hidden
                       bg-white dark:bg-dark-900 border-r border-dark-100 dark:border-dark-800
                       flex flex-col shadow-2xl"
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <SidebarContent
              userData={userData}
              navItems={navItems}
              role={role}
              roleBadgeColor={roleBadgeColor}
              onLogout={handleLogout}
              onNavClick={() => dispatch(setSidebarOpen(false))}
            />
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};

const SidebarContent = ({ userData, navItems, role, roleBadgeColor, onLogout, onNavClick }) => (
  <div className="flex flex-col h-full">
    {/* Logo */}
    <div className="h-16 flex items-center px-5 border-b border-dark-100 dark:border-dark-800 shrink-0">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-glow">
          <span className="text-white font-bold text-sm">SF</span>
        </div>
        <span className="font-bold text-xl text-dark-900 dark:text-white">SFSL</span>
      </div>
    </div>

    {/* User info */}
    {userData && (
      <div className="p-4 mx-3 mt-4 rounded-xl bg-dark-50 dark:bg-dark-800 border border-dark-100 dark:border-dark-700">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
            {userData.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-dark-900 dark:text-white truncate">{userData.name}</p>
            <span className={`text-xs text-white px-2 py-0.5 rounded-full font-medium ${roleBadgeColor[role] || 'bg-dark-400'}`}>
              {role?.toUpperCase()}
            </span>
          </div>
        </div>
      </div>
    )}

    {/* Navigation */}
    <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
      {navItems.map(({ label, path, icon }) => (
        <NavLink
          key={path}
          to={path}
          end={path === ROUTES.DONOR_DASHBOARD || path === ROUTES.NGO_DASHBOARD ||
               path === ROUTES.VOLUNTEER_DASHBOARD || path === ROUTES.ADMIN_DASHBOARD}
          onClick={onNavClick}
          className={({ isActive }) => `
            flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
            transition-all duration-200
            ${isActive
              ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
              : 'text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800 hover:text-dark-900 dark:hover:text-white'}
          `}
        >
          <span className="text-base">{icon}</span>
          {label}
        </NavLink>
      ))}
    </nav>

    {/* Logout */}
    <div className="p-3 border-t border-dark-100 dark:border-dark-800 shrink-0">
      <button
        onClick={onLogout}
        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                   text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
      >
        <span>🚪</span> Sign Out
      </button>
    </div>
  </div>
);

export default Sidebar;
