# SFSL — Save Food Save Lives: Project Report

## 1. Project Overview
SFSL is a real-time food rescue platform connecting Food Donors, NGOs, Volunteers, and Admins to reduce food waste and hunger.

## 2. Tech Stack
- **Frontend:** React 18 + Vite 8
- **Styling:** Tailwind CSS v3
- **State:** Redux Toolkit
- **Routing:** React Router DOM v7
- **Forms:** React Hook Form + Zod
- **Maps:** Leaflet.js + OpenStreetMap
- **Backend:** Firebase (Auth, Firestore, Storage)
- **Animations:** Framer Motion
- **Charts:** Recharts
- **PWA:** vite-plugin-pwa

## 3. Architecture
```
src/
 ├── app/         Redux store
 ├── components/  UI, forms, maps, cards, dashboard
 ├── firebase/    Firebase config
 ├── hooks/       useAuth, useGeolocation
 ├── layouts/     PublicLayout, AuthLayout, DashboardLayout
 ├── pages/       auth/, donor/, ngo/, volunteer/, admin/
 ├── redux/       slices: auth, donations, notifications, ui
 ├── routes/      AppRouter, guards
 ├── services/    authService, donationService, notificationService, userService
 └── utils/       formatDate, imageUtils, geoUtils, cn
```

## 4. User Roles
| Role | Permissions |
|------|------------|
| Donor | Post donations, view history |
| NGO | Browse map, claim donations |
| Volunteer | Accept tasks, update delivery status |
| Admin | Full access, user/NGO management |

## 5. Database Design (Firestore)

### users
```json
{ uid, name, email, role, phone, organizationName, verified, photoURL, createdAt }
```

### donations
```json
{ donationId, donorId, foodName, quantity, foodType, cookedTime, expiryTime, pickupAddress, lat, lng, images, status, assignedNgoId, assignedVolunteerId, createdAt }
```

### notifications
```json
{ id, userId, title, message, type, read, createdAt }
```

### deliveryTasks
```json
{ taskId, donationId, volunteerId, ngoId, pickupTime, deliveryStatus, completedAt }
```

## 6. Key Features

### Authentication
- Email/password and Google OAuth via Firebase Auth
- Session persistence with onAuthStateChanged listener
- Password reset via email
- Role-based redirect after login

### Donation System
- 4-step form: Food Details → Location → Photos → Review
- Image compression before upload to Firebase Storage
- Leaflet map with click-to-set pickup location
- Browser geolocation API for quick location detection
- Donation statuses: available → claimed → picked_up → delivered → expired
- Real-time Firestore listeners (onSnapshot)

### Map Integration
- Leaflet.js with OpenStreetMap tiles (free, no API key)
- Color-coded markers by donation status
- Auto-fit map bounds to visible donations
- Popup cards with food image, status badge, and claim button
- User location marker

### Real-time Notifications
- Firestore onSnapshot listeners per user
- Unread badge counter in header
- Notification types: donation_claimed, pickup_started, delivery_completed, food_expiring, task_assigned
- Mark individual or all as read

### Analytics Dashboard
- Recharts line chart: donations per day (7-day window)
- Recharts pie chart: status breakdown
- Animated stat counters (intersection observer)
- Role-accessible for all authenticated users; admin sees all data

### RBAC (Role-Based Access Control)
- GuestRoute: redirects logged-in users to their dashboard
- ProtectedRoute: requires authentication
- RoleRoute: requires specific role(s)
- Dynamic sidebar navigation per role

## 7. Security

### Firestore Rules Summary
```
users:       read=signedIn, write=own|admin
donations:   read=signedIn, create=donor, update=owner|ngo(claim)|volunteer(assigned)|admin
notifications: read/write=own user
deliveryTasks: create=ngo|admin, update=volunteer(assigned)|ngo|admin
```

### Storage Rules
- Images only (image/*)
- Max 5MB for donation images
- Max 2MB for avatars
- Authenticated users only

## 8. Component Explanations

### Button.jsx
Reusable button with 6 variants (primary, secondary, ghost, danger, accent, outline), 4 sizes, loading spinner, left/right icons, Framer Motion press animation.

### StatCard.jsx
Dashboard metric card with animated number counter triggered by IntersectionObserver, 6 color variants, trend badge (up/down).

### DonationForm.jsx
Multi-step form with Zod validation per step, Leaflet LocationPicker, image upload with canvas compression, review screen before submit.

### MapView.jsx
Leaflet MapContainer with custom SVG markers per status, FitBounds component, popup cards, user location marker.

### Sidebar.jsx
Role-based nav links, mobile drawer with Spring animation, user profile display, logout handler.

### DashboardHeader.jsx
Dynamic page title, theme toggle (dark/light), notification bell with unread badge, profile avatar link.

## 9. Redux State Management

| Slice | State |
|-------|-------|
| authSlice | user, userData, loading, error |
| donationsSlice | items, active, filters, pagination |
| notificationsSlice | items, unreadCount, loading |
| uiSlice | sidebarOpen, theme, activeModal |

## 10. Services Layer

| Service | Responsibility |
|---------|---------------|
| authService.js | registerWithEmail, loginWithEmail, loginWithGoogle, logout, resetPassword |
| donationService.js | createDonation, claimDonation, updateDonationStatus, subscribeToXxx |
| notificationService.js | createNotification, markRead, markAllRead, subscribeToNotifications |
| userService.js | getUserById, updateUserProfile, uploadAvatar, getAllUsers, verifyNGO |

## 11. PWA Support
- vite-plugin-pwa with Workbox generateSW mode
- Caches: app shell, Google Fonts, OpenStreetMap tiles
- Manifest: theme_color green, standalone display mode
- Auto-updates on new deployment

## 12. Deployment

### Firebase Hosting
```bash
npm run build
firebase deploy --only hosting
```

### Firestore & Storage Rules
```bash
firebase deploy --only firestore:rules,storage
```

### Environment Variables
All Firebase credentials stored in .env (never committed to git).

## 13. Folder/File Count
- ~40+ source files
- 4 role dashboards
- 9 pages total
- 15+ reusable components
- 4 Redux slices
- 4 service modules
- 2 custom hooks

## 14. Conclusion
SFSL demonstrates a production-grade React + Firebase architecture with real-time data, role-based access control, interactive maps, PWA support, and a modern UI/UX design system. The modular structure ensures scalability and maintainability for future feature additions.
