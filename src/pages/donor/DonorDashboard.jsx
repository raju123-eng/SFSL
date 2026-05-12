import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '@hooks/useAuth';
import { subscribeToDonorDonations } from '@services/donationService';
import { setDonations } from '@redux/slices/donationsSlice';
import { selectAllDonations } from '@redux/slices/donationsSlice';
import StatCard from '@components/dashboard/StatCard';
import DonationForm from '@components/forms/DonationForm';
import DonationCard from '@components/cards/DonationCard';
import { DONATION_STATUS } from '@constants';

const DonorDashboard = () => {
  return (
    <Routes>
      <Route index element={<DonorHome />} />
      <Route path="donate"  element={<DonateView />} />
      <Route path="history" element={<HistoryView />} />
    </Routes>
  );
};

const DonorHome = () => {
  const dispatch = useDispatch();
  const { userData } = useAuth();
  const donations = useSelector(selectAllDonations);
  const navigate = useNavigate();

  useEffect(() => {
    if (!userData?.uid) return;
    const unsub = subscribeToDonorDonations(userData.uid, (data) => {
      dispatch(setDonations(data));
    });
    return () => unsub();
  }, [userData?.uid, dispatch]);

  const stats = [
    { title: 'Total Donations', value: donations.length, icon: '🍱', color: 'primary', subtitle: 'All time' },
    { title: 'Available',       value: donations.filter(d => d.status === DONATION_STATUS.AVAILABLE).length, icon: '✅', color: 'green' },
    { title: 'Claimed',         value: donations.filter(d => d.status === DONATION_STATUS.CLAIMED).length, icon: '📦', color: 'blue' },
    { title: 'Delivered',       value: donations.filter(d => d.status === DONATION_STATUS.DELIVERED).length, icon: '🚀', color: 'purple' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <motion.div
        className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-3xl p-8 text-white relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      >
        <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <h2 className="text-2xl font-black mb-2">
          Good to see you, {userData?.name?.split(' ')[0]}! 👋
        </h2>
        <p className="text-primary-100 mb-6">Your donations are making a real difference in people's lives.</p>
        <button
          onClick={() => navigate('/donor/donate')}
          className="bg-white text-primary-700 font-bold px-6 py-3 rounded-xl hover:bg-primary-50 transition-colors"
        >
          + Donate Food Now
        </button>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <StatCard {...s} />
          </motion.div>
        ))}
      </div>

      {/* Recent donations */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-dark-900 dark:text-white">Recent Donations</h3>
          <button onClick={() => navigate('/donor/history')}
            className="text-sm text-primary-500 hover:text-primary-600 font-medium">
            View all →
          </button>
        </div>
        {donations.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700">
            <div className="text-6xl mb-4">🍱</div>
            <h4 className="font-bold text-dark-700 dark:text-dark-200 mb-2">No donations yet</h4>
            <p className="text-dark-400 text-sm mb-6">Start by donating your first batch of surplus food</p>
            <button onClick={() => navigate('/donor/donate')}
              className="bg-primary-500 hover:bg-primary-600 text-white font-bold px-6 py-3 rounded-xl transition-colors">
              Donate Now
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {donations.slice(0, 6).map((d) => <DonationCard key={d.donationId} donation={d} />)}
          </div>
        )}
      </div>
    </div>
  );
};

const DonateView = () => (
  <div className="max-w-2xl">
    <div className="mb-6">
      <h2 className="text-2xl font-bold text-dark-900 dark:text-white">Post a Donation</h2>
      <p className="text-dark-500 mt-1">Fill in the details about the food you'd like to donate</p>
    </div>
    <DonationForm />
  </div>
);

const HistoryView = () => {
  const donations = useSelector(selectAllDonations);
  return (
    <div>
      <h2 className="text-2xl font-bold text-dark-900 dark:text-white mb-6">Donation History</h2>
      {donations.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700">
          <div className="text-5xl mb-3">📋</div>
          <p className="text-dark-400">No donations yet</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {donations.map((d) => <DonationCard key={d.donationId} donation={d} showActions={false} />)}
        </div>
      )}
    </div>
  );
};

export default DonorDashboard;
