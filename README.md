# SFSL — Save Food, Save Lives 🍱

A production-grade, real-time food rescue platform built with React, Vite, Firebase, and Leaflet.js.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite 8 |
| Styling | Tailwind CSS v3 |
| Routing | React Router DOM v7 |
| State | Redux Toolkit |
| Forms | React Hook Form + Zod |
| Animations | Framer Motion |
| Maps | Leaflet.js + OpenStreetMap |
| Backend | Firebase (Auth, Firestore, Storage) |
| Charts | Recharts |
| PWA | vite-plugin-pwa + Workbox |
| Notifications | React Hot Toast |

---

## 📁 Project Structure

```
src/
 ├── app/              # Redux store
 ├── assets/           # Static assets
 ├── components/
 │    ├── cards/       # DonationCard
 │    ├── dashboard/   # Sidebar, DashboardHeader, StatCard
 │    ├── forms/       # DonationForm (multi-step)
 │    ├── maps/        # MapView (Leaflet)
 │    └── ui/          # Button, Input, Badge, Modal, PageLoader
 ├── constants/        # App-wide constants (roles, statuses, routes)
 ├── context/          # ThemeContext
 ├── firebase/         # Firebase init (config.js)
 ├── hooks/            # useAuth, useGeolocation
 ├── layouts/          # PublicLayout, AuthLayout, DashboardLayout
 ├── pages/
 │    ├── auth/        # LoginPage, RegisterPage, ForgotPasswordPage
 │    ├── admin/       # AdminDashboard
 │    ├── donor/       # DonorDashboard
 │    ├── ngo/         # NGODashboard
 │    ├── volunteer/   # VolunteerDashboard
 │    ├── AnalyticsPage.jsx
 │    ├── LandingPage.jsx
 │    ├── NotificationsPage.jsx
 │    └── ProfilePage.jsx
 ├── redux/
 │    └── slices/      # authSlice, donationsSlice, notificationsSlice, uiSlice
 ├── routes/           # AppRouter, guards (ProtectedRoute, RoleRoute, GuestRoute)
 ├── services/         # authService, donationService, notificationService, userService
 └── utils/            # formatDate, imageUtils, geoUtils, cn
```

---

## ⚙️ Setup & Installation

### 1. Clone & Install

```bash
git clone https://github.com/your-org/sfsl.git
cd sfsl
npm install
```

### 2. Configure Firebase

1. Create a project at [Firebase Console](https://console.firebase.google.com)
2. Enable **Email/Password** and **Google** auth providers
3. Create a **Firestore** database (start in test mode, then apply rules)
4. Enable **Firebase Storage**
5. Copy your config to `.env`:

```bash
cp .env.example .env
# Fill in your Firebase values
```

### 3. Deploy Firestore Rules

```bash
firebase login
firebase use --add   # select your project
firebase deploy --only firestore:rules,storage
```

### 4. Run Locally

```bash
npm run dev          # http://localhost:5173
```

### 5. Build for Production

```bash
npm run build        # outputs to /dist
firebase deploy --only hosting
```

---

## 👥 User Roles

| Role | Access |
|------|--------|
| **Donor** | Post donations, view own donation history, track status |
| **NGO** | Browse live map, claim available donations, manage pickups |
| **Volunteer** | Accept pickup tasks, update delivery status in real time |
| **Admin** | Full access: user management, NGO verification, analytics |

> Admin role must be assigned manually in Firestore: set `role: "admin"` on the user document.

---

## 🗄️ Firestore Data Model

### `users/{uid}`
```json
{ "uid", "name", "email", "role", "phone", "organizationName", "verified", "photoURL", "createdAt" }
```

### `donations/{id}`
```json
{ "donationId", "donorId", "foodName", "quantity", "foodType", "cookedTime", "expiryTime", "pickupAddress", "lat", "lng", "images", "status", "assignedNgoId", "assignedVolunteerId", "createdAt" }
```

### `notifications/{id}`
```json
{ "userId", "title", "message", "type", "read", "createdAt" }
```

### `deliveryTasks/{id}`
```json
{ "taskId", "donationId", "volunteerId", "ngoId", "pickupTime", "deliveryStatus", "completedAt" }
```

---

## 🔒 Security

- Firestore rules enforce RBAC (see `firestore.rules`)
- Storage rules restrict uploads to authenticated users with size/type limits
- All env vars prefixed with `VITE_` and never committed
- Input validation via Zod schemas on all forms

---

## 🌐 PWA Support

The app is PWA-enabled with:
- Offline caching of app shell and map tiles
- Install prompt
- Background sync ready

---

## 📊 Key Features

- ✅ Multi-step donation form with image upload + map location picker
- ✅ Real-time Firestore listeners (no polling)
- ✅ Role-based dashboards with dynamic sidebars
- ✅ Live Leaflet map with color-coded donation markers
- ✅ Animated stat cards with intersection-observer counters
- ✅ Dark/Light theme with persistence
- ✅ Responsive mobile-first layout
- ✅ Framer Motion page transitions
- ✅ Client-side image compression before upload
- ✅ Notification center with real-time unread badge
- ✅ Analytics with Recharts (line chart + pie chart)

---

## 📝 License

MIT — Built with ❤️ to fight hunger.
