import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,       // Firebase auth user (serializable)
  userData: null,   // Firestore profile (name, role, etc.)
  loading: true,    // true while auth state is resolving
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthLoading: (state, action) => {
      state.loading = action.payload;
    },
    setUser: (state, action) => {
      state.user = action.payload;
      state.loading = false;
      state.error = null;
    },
    setUserData: (state, action) => {
      state.userData = action.payload;
    },
    setAuthError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    clearAuth: (state) => {
      state.user = null;
      state.userData = null;
      state.loading = false;
      state.error = null;
    },
  },
});

export const { setAuthLoading, setUser, setUserData, setAuthError, clearAuth } = authSlice.actions;

// Selectors
export const selectUser = (state) => state.auth.user;
export const selectUserData = (state) => state.auth.userData;
export const selectRole = (state) => state.auth.userData?.role;
export const selectAuthLoading = (state) => state.auth.loading;
export const selectAuthError = (state) => state.auth.error;
export const selectIsAuthenticated = (state) => !!state.auth.user;

export default authSlice.reducer;
