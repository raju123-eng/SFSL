import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '@hooks/useAuth';
import { subscribeToNotifications, markNotificationRead, markAllNotificationsRead } from '@services/notificationService';
import { setNotifications, markAsRead, markAllAsRead, selectNotifications, selectUnreadCount } from '@redux/slices/notificationsSlice';
import { formatRelative } from '@utils/formatDate';
import Button from '@components/ui/Button';

const typeIcon = {
  donation_claimed:    '🎉',
  pickup_started:      '🚴',
  delivery_completed:  '✅',
  food_expiring:       '⏱️',
  task_assigned:       '📦',
  ngo_verified:        '🏛️',
  system:              '🔔',
};

const NotificationsPage = () => {
  const dispatch = useDispatch();
  const { userData } = useAuth();
  const notifications = useSelector(selectNotifications);
  const unreadCount = useSelector(selectUnreadCount);

  useEffect(() => {
    if (!userData?.uid) return;
    const unsub = subscribeToNotifications(userData.uid, (data) => {
      dispatch(setNotifications(data));
    });
    return () => unsub();
  }, [userData?.uid, dispatch]);

  const handleMarkRead = async (id) => {
    dispatch(markAsRead(id));
    await markNotificationRead(id).catch(console.error);
  };

  const handleMarkAll = async () => {
    dispatch(markAllAsRead());
    await markAllNotificationsRead(userData.uid).catch(console.error);
    toast.success('All notifications marked as read');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-dark-900 dark:text-white">Notifications</h2>
          {unreadCount > 0 && <p className="text-sm text-dark-400">{unreadCount} unread</p>}
        </div>
        {unreadCount > 0 && (
          <Button variant="ghost" size="sm" onClick={handleMarkAll}>Mark all read</Button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700">
          <div className="text-6xl mb-4">🔔</div>
          <h4 className="font-bold text-dark-700 dark:text-dark-200 mb-2">All caught up!</h4>
          <p className="text-dark-400 text-sm">You have no notifications</p>
        </div>
      ) : (
        <div className="space-y-2">
          {notifications.map((n, i) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => !n.read && handleMarkRead(n.id)}
              className={`flex gap-4 p-4 rounded-2xl border cursor-pointer transition-all duration-200
                ${n.read
                  ? 'bg-white dark:bg-dark-800 border-dark-100 dark:border-dark-700'
                  : 'bg-primary-50 dark:bg-primary-900/10 border-primary-200 dark:border-primary-800'
                }`}
            >
              <div className="w-10 h-10 rounded-xl bg-dark-100 dark:bg-dark-700 flex items-center justify-center text-xl shrink-0">
                {typeIcon[n.type] || '🔔'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className={`font-semibold text-sm ${n.read ? 'text-dark-700 dark:text-dark-200' : 'text-dark-900 dark:text-white'}`}>
                    {n.title}
                  </p>
                  {!n.read && <span className="w-2 h-2 rounded-full bg-primary-500 shrink-0" />}
                </div>
                <p className="text-sm text-dark-400 mt-0.5">{n.message}</p>
                <p className="text-xs text-dark-300 mt-1">{formatRelative(n.createdAt)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;
