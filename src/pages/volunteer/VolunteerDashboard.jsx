import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '@hooks/useAuth';
import { subscribeToVolunteerTasks, updateDonationStatus } from '@services/donationService';
import { setDonations, selectAllDonations } from '@redux/slices/donationsSlice';
import StatCard from '@components/dashboard/StatCard';
import { DONATION_STATUS } from '@constants';
import { formatRelative } from '@utils/formatDate';
import Badge from '@components/ui/Badge';
import Button from '@components/ui/Button';

const VolunteerDashboard = () => (
  <Routes>
    <Route index element={<VolunteerHome />} />
    <Route path="tasks"   element={<TasksView />} />
    <Route path="history" element={<HistoryView />} />
  </Routes>
);

const statusBadge = {
  [DONATION_STATUS.CLAIMED]:   { variant: 'primary', label: 'Ready for Pickup' },
  [DONATION_STATUS.PICKED_UP]: { variant: 'warning', label: 'In Transit' },
  [DONATION_STATUS.DELIVERED]: { variant: 'success', label: 'Delivered' },
};

const VolunteerHome = () => {
  const dispatch = useDispatch();
  const { userData } = useAuth();
  const tasks = useSelector(selectAllDonations);

  useEffect(() => {
    if (!userData?.uid) return;
    const unsub = subscribeToVolunteerTasks(userData.uid, (data) => dispatch(setDonations(data)));
    return () => unsub();
  }, [userData?.uid, dispatch]);

  const activeTasks    = tasks.filter(t => t.status !== DONATION_STATUS.DELIVERED);
  const completedTasks = tasks.filter(t => t.status === DONATION_STATUS.DELIVERED);

  const stats = [
    { title: 'Active Tasks',  value: activeTasks.length,         icon: '📦', color: 'primary' },
    { title: 'Delivered',     value: completedTasks.length,      icon: '✅', color: 'green' },
    { title: 'Meals Rescued', value: `${completedTasks.length * 5}+`, icon: '🍱', color: 'accent' },
    { title: 'Impact Score',  value: completedTasks.length * 10, icon: '⭐', color: 'purple' },
  ];

  const handleStatusUpdate = async (task, nextStatus) => {
    try {
      await updateDonationStatus(task.id, nextStatus);
      toast.success(`Status updated!`);
    } catch {
      toast.error('Failed to update status.');
    }
  };

  return (
    <div className="space-y-8">
      <motion.div
        className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-8 text-white relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      >
        <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <h2 className="text-2xl font-black mb-2">Volunteer Hub 🚴</h2>
        <p className="text-purple-100">Welcome, {userData?.name}! Ready to make a difference today?</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <StatCard {...s} />
          </motion.div>
        ))}
      </div>

      <div>
        <h3 className="text-lg font-bold text-dark-900 dark:text-white mb-4">Active Tasks</h3>
        {activeTasks.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700">
            <div className="text-5xl mb-3">🎉</div>
            <p className="text-dark-400">No active tasks right now</p>
          </div>
        ) : (
          <div className="space-y-4">
            {activeTasks.map((task) => (
              <TaskItem key={task.donationId || task.id} task={task} onUpdate={handleStatusUpdate} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const TaskItem = ({ task, onUpdate }) => {
  const badge   = statusBadge[task.status] || { variant: 'default', label: task.status };
  const canPickup  = task.status === DONATION_STATUS.CLAIMED;
  const canDeliver = task.status === DONATION_STATUS.PICKED_UP;

  return (
    <motion.div
      className="bg-white dark:bg-dark-800 rounded-2xl p-5 border border-dark-100 dark:border-dark-700 card-hover"
      initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-bold text-dark-900 dark:text-white">{task.foodName}</h4>
          <p className="text-sm text-dark-400 mt-0.5">{task.pickupAddress}</p>
        </div>
        <Badge variant={badge.variant} dot>{badge.label}</Badge>
      </div>
      <div className="flex items-center gap-2 mt-4">
        {canPickup  && <Button size="sm" onClick={() => onUpdate(task, DONATION_STATUS.PICKED_UP)}>🚴 Start Pickup</Button>}
        {canDeliver && <Button size="sm" variant="accent" onClick={() => onUpdate(task, DONATION_STATUS.DELIVERED)}>✅ Mark Delivered</Button>}
        <span className="text-xs text-dark-400 ml-auto">{formatRelative(task.createdAt)}</span>
      </div>
    </motion.div>
  );
};

const TasksView = () => {
  const tasks = useSelector(selectAllDonations);
  return (
    <div>
      <h2 className="text-2xl font-bold text-dark-900 dark:text-white mb-6">My Tasks</h2>
      <div className="space-y-4">
        {tasks.map(t => <TaskItem key={t.donationId || t.id} task={t} onUpdate={() => {}} />)}
      </div>
    </div>
  );
};

const HistoryView = () => {
  const tasks     = useSelector(selectAllDonations);
  const completed = tasks.filter(t => t.status === DONATION_STATUS.DELIVERED);
  return (
    <div>
      <h2 className="text-2xl font-bold text-dark-900 dark:text-white mb-6">Delivery History</h2>
      {completed.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700">
          <div className="text-5xl mb-3">📋</div>
          <p className="text-dark-400">No completed deliveries yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {completed.map(t => <TaskItem key={t.donationId || t.id} task={t} onUpdate={() => {}} />)}
        </div>
      )}
    </div>
  );
};

export default VolunteerDashboard;
