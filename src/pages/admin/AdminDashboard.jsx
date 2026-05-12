import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { subscribeToAllDonations } from '@services/donationService';
import { getAllUsers, verifyNGO, suspendUser } from '@services/userService';
import { setDonations, selectAllDonations } from '@redux/slices/donationsSlice';
import StatCard from '@components/dashboard/StatCard';
import Badge from '@components/ui/Badge';
import Button from '@components/ui/Button';
import { ROLES, DONATION_STATUS } from '@constants';
import { formatDate } from '@utils/formatDate';

const AdminDashboard = () => (
  <Routes>
    <Route index     element={<AdminHome />} />
    <Route path="users"     element={<UsersView />} />
    <Route path="donations" element={<DonationsView />} />
    <Route path="verify"    element={<VerifyNGOsView />} />
  </Routes>
);

const AdminHome = () => {
  const dispatch  = useDispatch();
  const donations = useSelector(selectAllDonations);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const unsub = subscribeToAllDonations((data) => dispatch(setDonations(data)));
    getAllUsers().then(setUsers).catch(console.error);
    return () => unsub();
  }, [dispatch]);

  const stats = [
    { title: 'Total Users',     value: users.length,                                              icon: '👥', color: 'blue' },
    { title: 'Total Donations', value: donations.length,                                          icon: '🍱', color: 'primary' },
    { title: 'Delivered',       value: donations.filter(d => d.status === DONATION_STATUS.DELIVERED).length, icon: '✅', color: 'green' },
    { title: 'NGO Partners',    value: users.filter(u => u.role === ROLES.NGO).length,            icon: '🏛️', color: 'purple' },
  ];

  return (
    <div className="space-y-8">
      <motion.div
        className="bg-gradient-to-r from-red-600 to-orange-600 rounded-3xl p-8 text-white relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-black mb-2">Admin Control Center ⚙️</h2>
        <p className="text-red-100">Monitor and manage the entire SFSL platform</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <StatCard {...s} />
          </motion.div>
        ))}
      </div>

      {/* Recent activity */}
      <div className="bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700 overflow-hidden">
        <div className="p-5 border-b border-dark-100 dark:border-dark-700">
          <h3 className="font-bold text-dark-900 dark:text-white">Recent Donations</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-dark-50 dark:bg-dark-900">
                {['Food', 'Donor', 'Status', 'Created'].map(h => (
                  <th key={h} className="px-4 py-3 text-left font-semibold text-dark-500 dark:text-dark-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {donations.slice(0, 10).map((d) => (
                <tr key={d.donationId} className="border-t border-dark-100 dark:border-dark-700 hover:bg-dark-50 dark:hover:bg-dark-900/50">
                  <td className="px-4 py-3 font-medium text-dark-900 dark:text-white">{d.foodName}</td>
                  <td className="px-4 py-3 text-dark-500">{d.donorId?.slice(0, 8)}…</td>
                  <td className="px-4 py-3"><Badge variant={d.status === 'delivered' ? 'success' : d.status === 'available' ? 'primary' : 'warning'} dot>{d.status}</Badge></td>
                  <td className="px-4 py-3 text-dark-400">{formatDate(d.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const UsersView = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllUsers().then(u => { setUsers(u); setLoading(false); }).catch(console.error);
  }, []);

  const handleSuspend = async (uid, name) => {
    if (!confirm(`Suspend ${name}?`)) return;
    try {
      await suspendUser(uid);
      setUsers(prev => prev.filter(u => u.id !== uid));
      toast.success(`${name} suspended`);
    } catch { toast.error('Failed'); }
  };

  const roleColor = { [ROLES.DONOR]: 'accent', [ROLES.NGO]: 'primary', [ROLES.VOLUNTEER]: 'purple', [ROLES.ADMIN]: 'danger' };

  return (
    <div>
      <h2 className="text-2xl font-bold text-dark-900 dark:text-white mb-6">User Management</h2>
      <div className="bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-dark-50 dark:bg-dark-900">
                {['Name', 'Email', 'Role', 'Verified', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left font-semibold text-dark-500 dark:text-dark-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} className="border-t border-dark-100 dark:border-dark-700">
                  <td className="px-4 py-3 font-medium text-dark-900 dark:text-white">{u.name}</td>
                  <td className="px-4 py-3 text-dark-500">{u.email}</td>
                  <td className="px-4 py-3"><Badge variant={roleColor[u.role] || 'default'}>{u.role}</Badge></td>
                  <td className="px-4 py-3">{u.verified ? '✅' : '⏳'}</td>
                  <td className="px-4 py-3">
                    <Button size="sm" variant="danger" onClick={() => handleSuspend(u.id, u.name)}>Suspend</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const DonationsView = () => {
  const donations = useSelector(selectAllDonations);
  return (
    <div>
      <h2 className="text-2xl font-bold text-dark-900 dark:text-white mb-6">All Donations ({donations.length})</h2>
      <div className="bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-dark-50 dark:bg-dark-900">
                {['Food', 'Quantity', 'Type', 'Status', 'Address', 'Created'].map(h => (
                  <th key={h} className="px-4 py-3 text-left font-semibold text-dark-500 dark:text-dark-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {donations.map(d => (
                <tr key={d.donationId} className="border-t border-dark-100 dark:border-dark-700 hover:bg-dark-50 dark:hover:bg-dark-900/50">
                  <td className="px-4 py-3 font-medium text-dark-900 dark:text-white">{d.foodName}</td>
                  <td className="px-4 py-3 text-dark-500">{d.quantity}</td>
                  <td className="px-4 py-3 text-dark-500">{d.foodType}</td>
                  <td className="px-4 py-3"><Badge variant={d.status === 'delivered' ? 'success' : 'primary'} dot>{d.status}</Badge></td>
                  <td className="px-4 py-3 text-dark-400 max-w-[200px] truncate">{d.pickupAddress}</td>
                  <td className="px-4 py-3 text-dark-400">{formatDate(d.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const VerifyNGOsView = () => {
  const [ngos, setNgos] = useState([]);

  useEffect(() => {
    getAllUsers(ROLES.NGO).then(setNgos).catch(console.error);
  }, []);

  const handleVerify = async (uid, name) => {
    try {
      await verifyNGO(uid);
      setNgos(prev => prev.map(n => n.id === uid ? { ...n, verified: true } : n));
      toast.success(`${name} verified!`);
    } catch { toast.error('Failed to verify'); }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-dark-900 dark:text-white mb-6">NGO Verification</h2>
      <div className="space-y-4">
        {ngos.filter(n => !n.verified).map(ngo => (
          <div key={ngo.id} className="bg-white dark:bg-dark-800 rounded-2xl p-5 border border-dark-100 dark:border-dark-700 flex items-center justify-between">
            <div>
              <h4 className="font-bold text-dark-900 dark:text-white">{ngo.organizationName || ngo.name}</h4>
              <p className="text-sm text-dark-400">{ngo.email}</p>
            </div>
            <Button size="sm" onClick={() => handleVerify(ngo.id, ngo.name)}>✅ Verify</Button>
          </div>
        ))}
        {ngos.filter(n => !n.verified).length === 0 && (
          <div className="text-center py-12 bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700">
            <div className="text-5xl mb-3">🎉</div>
            <p className="text-dark-400">All NGOs are verified</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
