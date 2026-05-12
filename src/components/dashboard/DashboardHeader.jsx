import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import { toggleSidebar, setTheme, selectTheme } from '@redux/slices/uiSlice';
import { selectUnreadCount } from '@redux/slices/notificationsSlice';
import { ROUTES } from '@constants';

const pageTitles = {
  [ROUTES.DONOR_DASHBOARD]:     'Donor Dashboard',
  [ROUTES.NGO_DASHBOARD]:       'NGO Dashboard',
  [ROUTES.VOLUNTEER_DASHBOARD]: 'Volunteer Dashboard',
  [ROUTES.ADMIN_DASHBOARD]:     'Admin Dashboard',
  [ROUTES.PROFILE]:             'Profile Settings',
  [ROUTES.NOTIFICATIONS]:       'Notifications',
  [ROUTES.ANALYTICS]:           'Analytics',
};

const DashboardHeader = () => {
  const dispatch     = useDispatch();
  const theme        = useSelector(selectTheme);
  const unreadCount  = useSelector(selectUnreadCount);
  const location     = useLocation();

  const title = Object.entries(pageTitles).find(([path]) =>
    location.pathname.startsWith(path)
  )?.[1] ?? 'Dashboard';

  const toggleTheme = () => dispatch(setTheme(theme === 'dark' ? 'light' : 'dark'));

  return (
    <header className="h-16 shrink-0 border-b border-dark-100 dark:border-dark-800
                       bg-white dark:bg-dark-900 flex items-center justify-between px-6">
      {/* Left: hamburger + page title */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="w-9 h-9 rounded-xl flex items-center justify-center
                     text-dark-500 hover:text-dark-700 hover:bg-dark-100
                     dark:text-dark-400 dark:hover:text-dark-200 dark:hover:bg-dark-800
                     transition-colors lg:hidden"
          aria-label="Toggle sidebar"
        >
          ☰
        </button>
        <h1 className="text-lg font-bold text-dark-900 dark:text-white">{title}</h1>
      </div>

      {/* Right: theme + notifications + avatar */}
      <div className="flex items-center gap-3">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="w-9 h-9 rounded-xl flex items-center justify-center
                     text-dark-500 hover:text-dark-700 hover:bg-dark-100
                     dark:text-dark-400 dark:hover:text-dark-200 dark:hover:bg-dark-800
                     transition-colors text-lg"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        {/* Notifications */}
        <Link
          to={ROUTES.NOTIFICATIONS}
          className="relative w-9 h-9 rounded-xl flex items-center justify-center
                     text-dark-500 hover:text-dark-700 hover:bg-dark-100
                     dark:text-dark-400 dark:hover:text-dark-200 dark:hover:bg-dark-800
                     transition-colors text-lg"
          aria-label="Notifications"
        >
          🔔
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-red-500
                             text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </Link>

        {/* Profile avatar */}
        <Link to={ROUTES.PROFILE}
          className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600
                     flex items-center justify-center text-white font-bold text-sm
                     hover:shadow-glow transition-all duration-200"
        >
          P
        </Link>
      </div>
    </header>
  );
};

export default DashboardHeader;
