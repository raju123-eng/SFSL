export const ROLES = {
  DONOR: 'donor',
  NGO: 'ngo',
  VOLUNTEER: 'volunteer',
  ADMIN: 'admin',
};

export const DONATION_STATUS = {
  AVAILABLE: 'available',
  CLAIMED: 'claimed',
  PICKED_UP: 'picked_up',
  DELIVERED: 'delivered',
  EXPIRED: 'expired',
};

export const DELIVERY_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const FOOD_TYPES = [
  'Cooked Meal',
  'Raw Vegetables',
  'Fruits',
  'Bakery Items',
  'Packaged Food',
  'Dairy Products',
  'Rice & Grains',
  'Snacks',
  'Beverages',
  'Other',
];

export const NOTIFICATION_TYPES = {
  DONATION_CLAIMED: 'donation_claimed',
  PICKUP_STARTED: 'pickup_started',
  DELIVERY_COMPLETED: 'delivery_completed',
  FOOD_EXPIRING: 'food_expiring',
  TASK_ASSIGNED: 'task_assigned',
  NGO_VERIFIED: 'ngo_verified',
  SYSTEM: 'system',
};

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  DONOR_DASHBOARD: '/donor',
  NGO_DASHBOARD: '/ngo',
  VOLUNTEER_DASHBOARD: '/volunteer',
  ADMIN_DASHBOARD: '/admin',
  PROFILE: '/profile',
  NOTIFICATIONS: '/notifications',
  ANALYTICS: '/analytics',
  UNAUTHORIZED: '/unauthorized',
};

export const COLLECTIONS = {
  USERS: 'users',
  DONATIONS: 'donations',
  NOTIFICATIONS: 'notifications',
  DELIVERY_TASKS: 'deliveryTasks',
  ANALYTICS: 'analytics',
};

export const STATUS_COLORS = {
  available: { bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500' },
  claimed:   { bg: 'bg-blue-100',  text: 'text-blue-700',  dot: 'bg-blue-500' },
  picked_up: { bg: 'bg-yellow-100', text: 'text-yellow-700', dot: 'bg-yellow-500' },
  delivered: { bg: 'bg-purple-100', text: 'text-purple-700', dot: 'bg-purple-500' },
  expired:   { bg: 'bg-red-100',   text: 'text-red-700',   dot: 'bg-red-500' },
};

export const MAP_CONFIG = {
  DEFAULT_CENTER: [20.5937, 78.9629], // India center
  DEFAULT_ZOOM: 5,
  TILE_URL: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  ATTRIBUTION: '© <a href="https://openstreetmap.org">OpenStreetMap</a> contributors',
};
