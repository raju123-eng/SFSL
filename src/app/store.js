import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@redux/slices/authSlice';
import donationsReducer from '@redux/slices/donationsSlice';
import notificationsReducer from '@redux/slices/notificationsSlice';
import uiReducer from '@redux/slices/uiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    donations: donationsReducer,
    notifications: notificationsReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Firebase Timestamp objects are not serializable; ignore them
        ignoredActions: ['auth/setUser', 'auth/setUserData', 'donations/setDonations', 'donations/addDonation'],
        ignoredPaths: ['auth.userData.createdAt', 'donations.items'],
      },
    }),
  devTools: import.meta.env.DEV,
});

export default store;
