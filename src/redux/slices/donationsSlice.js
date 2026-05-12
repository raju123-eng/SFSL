import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  active: null,
  loading: false,
  error: null,
  filters: {
    status: 'all',
    foodType: 'all',
    radius: null,
  },
  pagination: {
    page: 1,
    limit: 12,
    hasMore: true,
  },
};

const donationsSlice = createSlice({
  name: 'donations',
  initialState,
  reducers: {
    setDonations: (state, action) => {
      state.items = action.payload;
      state.loading = false;
    },
    setActiveDonation: (state, action) => {
      state.active = action.payload;
    },
    addDonation: (state, action) => {
      state.items.unshift(action.payload);
    },
    updateDonation: (state, action) => {
      const idx = state.items.findIndex((d) => d.donationId === action.payload.donationId);
      if (idx !== -1) state.items[idx] = action.payload;
      if (state.active?.donationId === action.payload.donationId) state.active = action.payload;
    },
    removeDonation: (state, action) => {
      state.items = state.items.filter((d) => d.donationId !== action.payload);
    },
    setDonationsLoading: (state, action) => {
      state.loading = action.payload;
    },
    setDonationsError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
    },
  },
});

export const {
  setDonations,
  setActiveDonation,
  addDonation,
  updateDonation,
  removeDonation,
  setDonationsLoading,
  setDonationsError,
  setFilters,
  clearFilters,
} = donationsSlice.actions;

export const selectAllDonations = (state) => state.donations.items;
export const selectActiveDonation = (state) => state.donations.active;
export const selectDonationsLoading = (state) => state.donations.loading;
export const selectDonationFilters = (state) => state.donations.filters;
export const selectFilteredDonations = (state) => {
  const { items, filters } = state.donations;
  return items.filter((d) => {
    if (filters.status !== 'all' && d.status !== filters.status) return false;
    if (filters.foodType !== 'all' && d.foodType !== filters.foodType) return false;
    return true;
  });
};

export default donationsSlice.reducer;
