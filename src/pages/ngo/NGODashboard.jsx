import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '@hooks/useAuth';
import { subscribeToAvailableDonations, claimDonation } from '@services/donationService';
import { setDonations } from '@redux/slices/donationsSlice';
import { selectAllDonations, selectFilteredDonations } from '@redux/slices/donationsSlice';
import StatCard from '@components/dashboard/StatCard';
import DonationCard from '@components/cards/DonationCard';
import MapView from '@components/maps/MapView';
import { DONATION_STATUS } from '@constants';

const NGODashboard = () => (
  <Routes>
    <Route index element={<NGOHome />} />
    <Route path="map"        element={<NGOMapView />} />
    <Route path="claimed"    element={<NGOClaimedView />} />
    <Route path="volunteers" element={<NGOVolunteersView />} />
  </Routes>
);

const NGOHome = () => {
  const dispatch = useDispatch();
  const { userData } = useAuth();
  const donations = useSelector(selectAllDonations);
  const navigate = useNavigate();
  const [claiming, setClaiming] = useState(null);

  useEffect(() => {
    const unsub = subscribeToAvailableDonations((data) => dispatch(setDonations(data)));
    return () => unsub();
  }, [dispatch]);

  const handleClaim = async (donation) => {
    if (!userData?.uid) return;
    setClaiming(donation.donationId);
    try {
      await claimDonation(donation.id, userData.uid, donation.donorId, donation.foodName);
      toast.success(`Claimed "${donation.foodName}"!`);
    } catch {
      toast.error('Failed to claim donation.');
    } finally {
      setClaiming(null);
    }
  };

  const stats = [
    { title: 'Available Now',  value: donations.length, icon: '🍱', color: 'primary' },
    { title: 'Claimed by Us',  value: donations.filter(d => d.assignedNgoId === userData?.uid).length, icon: '✅', color: 'green' },
    { title: 'In Transit',     value: donations.filter(d => d.status === DONATION_STATUS.PICKED_UP && d.assignedNgoId === userData?.uid).length, icon: '🚴', color: 'accent' },
    { title: 'Delivered',      value: donations.filter(d => d.status === DONATION_STATUS.DELIVERED && d.assignedNgoId === userData?.uid).length, icon: '🏆', color: 'purple' },
  ];

  return (
    <div className="space-y-8">
      <motion.div
        className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-8 text-white relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      >
        <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <h2 className="text-2xl font-black mb-2">NGO Dashboard 🏛️</h2>
        <p className="text-blue-100 mb-4">{userData?.organizationName || userData?.name} — Finding food to rescue</p>
        <button onClick={() => navigate('/ngo/map')}
          className="bg-white text-blue-700 font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors">
          Browse Map →
        </button>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <StatCard {...s} />
          </motion.div>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-dark-900 dark:text-white">Available Donations Near You</h3>
          <button onClick={() => navigate('/ngo/map')} className="text-sm text-primary-500 font-medium">View map →</button>
        </div>
        {donations.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700">
            <div className="text-5xl mb-3">🔍</div>
            <p className="text-dark-400">No available donations at the moment</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {donations.slice(0, 6).map((d) => (
              <DonationCard
                key={d.donationId}
                donation={d}
                action={{ label: claiming === d.donationId ? 'Claiming…' : 'Claim Donation', onClick: () => handleClaim(d) }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const NGOMapView = () => {
  const donations = useSelector(selectAllDonations);
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-dark-900 dark:text-white">Live Donation Map</h2>
      <div className="h-[600px] rounded-2xl overflow-hidden shadow-card">
        <MapView donations={donations} />
      </div>
    </div>
  );
};

const NGOClaimedView = () => {
  const { userData } = useAuth();
  const donations = useSelector(selectAllDonations);
  const claimed = donations.filter(d => d.assignedNgoId === userData?.uid);

  return (
    <div>
      <h2 className="text-2xl font-bold text-dark-900 dark:text-white mb-6">Claimed Donations</h2>
      {claimed.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700">
          <div className="text-5xl mb-3">📋</div>
          <p className="text-dark-400">No claimed donations yet</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {claimed.map((d) => <DonationCard key={d.donationId} donation={d} showActions={false} />)}
        </div>
      )}
    </div>
  );
};

const NGOVolunteersView = () => (
  <div className="text-center py-20">
    <div className="text-5xl mb-4">👥</div>
    <h3 className="text-xl font-bold text-dark-700 dark:text-dark-200">Volunteer Management</h3>
    <p className="text-dark-400 mt-2">Assign and track volunteers for your deliveries.</p>
  </div>
);

export default NGODashboard;
