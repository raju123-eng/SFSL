import React from 'react';
import { motion } from 'framer-motion';
import Badge from '@components/ui/Badge';
import { DONATION_STATUS, STATUS_COLORS } from '@constants';
import { formatRelative, getExpiryCountdown } from '@utils/formatDate';

const statusVariantMap = {
  [DONATION_STATUS.AVAILABLE]: 'success',
  [DONATION_STATUS.CLAIMED]:   'primary',
  [DONATION_STATUS.PICKED_UP]: 'warning',
  [DONATION_STATUS.DELIVERED]: 'purple',
  [DONATION_STATUS.EXPIRED]:   'danger',
};

const DonationCard = ({ donation, action, showActions = true }) => {
  const countdown = getExpiryCountdown(donation.expiryTime);

  return (
    <motion.div
      className="bg-white dark:bg-dark-800 rounded-2xl overflow-hidden border border-dark-100 dark:border-dark-700 card-hover flex flex-col"
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      layout
    >
      {/* Image */}
      <div className="relative h-40 bg-dark-100 dark:bg-dark-700 shrink-0">
        {donation.images?.[0] ? (
          <img src={donation.images[0]} alt={donation.foodName}
            className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl">🍱</div>
        )}
        <div className="absolute top-3 left-3">
          <Badge variant={statusVariantMap[donation.status] || 'default'} dot>
            {donation.status?.replace('_', ' ')}
          </Badge>
        </div>
        {countdown && donation.status === DONATION_STATUS.AVAILABLE && (
          <div className={`absolute top-3 right-3 px-2 py-1 rounded-lg text-xs font-bold
            ${countdown === 'Expired' ? 'bg-red-500 text-white' : 'bg-accent-500 text-white'}`}>
            ⏱ {countdown}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h4 className="font-bold text-dark-900 dark:text-white truncate">{donation.foodName}</h4>
        <div className="flex items-center gap-3 mt-1 text-xs text-dark-400">
          <span>📦 {donation.quantity}</span>
          <span>•</span>
          <span>🍽 {donation.foodType}</span>
        </div>
        {donation.pickupAddress && (
          <p className="text-xs text-dark-400 mt-2 truncate-2">
            📍 {donation.pickupAddress}
          </p>
        )}

        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="text-xs text-dark-400">{formatRelative(donation.createdAt)}</span>
          {showActions && action && (
            <button
              onClick={action.onClick}
              className="text-xs font-semibold bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400
                         px-3 py-1.5 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors"
            >
              {action.label}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default DonationCard;
