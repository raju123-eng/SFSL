import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts';
import { motion } from 'framer-motion';
import { subscribeToAllDonations } from '@services/donationService';
import { setDonations, selectAllDonations } from '@redux/slices/donationsSlice';
import { DONATION_STATUS } from '@constants';
import StatCard from '@components/dashboard/StatCard';
import dayjs from 'dayjs';

const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#a855f7', '#ef4444'];

const AnalyticsPage = () => {
  const dispatch  = useDispatch();
  const donations = useSelector(selectAllDonations);

  useEffect(() => {
    const unsub = subscribeToAllDonations((data) => dispatch(setDonations(data)));
    return () => unsub();
  }, [dispatch]);

  // Status breakdown for pie chart
  const statusData = Object.values(DONATION_STATUS).map(s => ({
    name: s.replace('_', ' '),
    value: donations.filter(d => d.status === s).length,
  })).filter(d => d.value > 0);

  // Donations per day (last 7 days)
  const dailyData = Array.from({ length: 7 }, (_, i) => {
    const day = dayjs().subtract(6 - i, 'day');
    return {
      day: day.format('DD MMM'),
      count: donations.filter(d => dayjs(d.createdAt).isSame(day, 'day')).length,
    };
  });

  const stats = [
    { title: 'Total Donations', value: donations.length, icon: '🍱', color: 'primary', trend: 'up', trendValue: '12%' },
    { title: 'Meals Delivered', value: donations.filter(d => d.status === DONATION_STATUS.DELIVERED).length, icon: '✅', color: 'green' },
    { title: 'Available Now',   value: donations.filter(d => d.status === DONATION_STATUS.AVAILABLE).length, icon: '📍', color: 'blue' },
    { title: 'Expired',         value: donations.filter(d => d.status === DONATION_STATUS.EXPIRED).length, icon: '⚠️', color: 'red' },
  ];

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-dark-900 dark:text-white">Impact Analytics</h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <StatCard {...s} />
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Daily donations line chart */}
        <div className="bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700 p-6">
          <h3 className="font-bold text-dark-900 dark:text-white mb-4">Donations (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={dailyData}>
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} allowDecimals={false} />
              <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '12px', color: '#f1f5f9' }} />
              <Line type="monotone" dataKey="count" stroke="#22c55e" strokeWidth={3} dot={{ fill: '#22c55e', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Status pie chart */}
        <div className="bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700 p-6">
          <h3 className="font-bold text-dark-900 dark:text-white mb-4">Donation Status Breakdown</h3>
          {statusData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {statusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '12px', color: '#f1f5f9' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[220px] flex items-center justify-center text-dark-400">No data yet</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
