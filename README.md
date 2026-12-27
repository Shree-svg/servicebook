# 🛠️ ServiceBook — Full-Stack Service Booking Platform

<div align="center">

![ServiceBook Banner](https://img.shields.io/badge/ServiceBook-MERN%20Platform-c084fc?style=for-the-badge&logo=react&logoColor=white)

[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)
[![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white)](https://render.com)

**A production-grade Urban Company-style marketplace built with the MERN stack.**
Book home services, manage jobs as a provider, and oversee the platform as admin.

[🚀 Live Demo](https://servicebook-97f5qqwbq-shree-svgs-projects.vercel.app) · [🔌 API](https://servicebook-cbra.onrender.com) · [💻 GitHub](https://github.com/Shree-svg/servicebook) · [🐛 Report Bug](https://github.com/Shree-svg/servicebook/issues)

</div>

---

## 🌐 Live Links

| Service | URL |
|---------|-----|
| 🎨 Frontend | https://servicebook-97f5qqwbq-shree-svgs-projects.vercel.app |
| 🔌 Backend API | https://servicebook-cbra.onrender.com/api |
| 💻 GitHub Repo | https://github.com/Shree-svg/servicebook |

> ⚠️ Backend runs on Render's free tier — first request may take 50 seconds to wake up.

---

## ✨ Features

### 👤 Customer
- Browse and search services by category
- **4-step booking flow** — Schedule → Address → Payment → Confirm
- Real-time booking tracking with live status timeline
- Rate and review completed services
- Rewards dashboard and premium plans

### 🔧 Provider
- Job management dashboard (Accept / Start / Complete)
- Earnings wallet and transaction history
- Performance analytics and ratings overview
- Provider rewards program

### 🛡️ Admin
- Provider verification queue (Approve / Reject)
- Dispute resolution system
- Full platform oversight

---

## 🎨 Design System — Velvet Dusk

Custom dark theme built from Google Stitch prototypes. 19 screens across 3 roles.

| Token | Value | Usage |
|-------|-------|-------|
| Background | `#0d0d14` | App background |
| Surface | `#13131f` | Cards & panels |
| Primary | `#c084fc` | Buttons & accents |
| Secondary | `#f472b6` | Highlights |
| Tertiary | `#67e8f9` | Info & tags |
| Success | `#86efac` | Status badges |

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + Tailwind CSS |
| Backend | Node.js + Express.js |
| Database | MongoDB Atlas + Mongoose |
| Auth | JWT + bcrypt + Role-based guards |
| Security | Helmet + CORS + Morgan + Rate Limiting |
| Hosting | Vercel (frontend) + Render (backend) |

---

## 📁 Project Structure

```
servicebook/
├── client/                 # React frontend (Vercel)
│   ├── src/
│   │   ├── api/            # Axios config + interceptors
│   │   ├── components/     # ProtectedRoute, AdminLayout
│   │   ├── context/        # AuthContext (JWT + session restore)
│   │   └── pages/
│   │       ├── booking/    # 4-step booking flow
│   │       ├── provider/   # Provider dashboard pages
│   │       └── admin/      # Admin panel pages
│   └── tailwind.config.js  # Velvet Dusk design tokens
│
└── server/                 # Express backend (Render)
    ├── controllers/        # Auth, Booking, Service, Admin
    ├── middleware/         # Auth guard, error handler, rate limiter
    ├── models/             # User, Service, Booking, Review
    ├── routes/             # REST API routes
    └── utils/              # JWT generator, ApiError
```

---

## ⚙️ Local Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier works)

### 1. Clone the repo
```bash
git clone https://github.com/Shree-svg/servicebook.git
cd servicebook
```

### 2. Backend setup
```bash
cd server
cp .env.example .env
```

Fill in `server/.env`:
```env
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secret_key
PORT=5001
CLIENT_URL=http://localhost:5173
```

```bash
npm install
SEED_DEMO_ACCOUNTS=true node seed.js   # OPTIONAL demo seed: wipes DB, creates known-password demo accounts (throwaway DB only)
npm run dev       # Starts on port 5001
```

### 3. Frontend setup
```bash
cd ../client
```

Create `client/.env`:
```env
VITE_API_URL=http://localhost:5001/api
```

```bash
npm install
npm run dev       # Starts on port 5173
```

### 4. Demo accounts (opt-in only)

No demo accounts are created by default, and no credentials are published
here. Seeding (`seed.js`, `npm run seed`, or `SEED_DB=true` on boot) wipes
every collection and creates demo accounts (including an admin) with
passwords known to anyone who can read the seed source, so it only runs
with explicit opt-in against a throwaway database:

```bash
cd server
SEED_DEMO_ACCOUNTS=true node seed.js
```

`SEED_DB=true` on boot additionally requires `SEED_DEMO_ACCOUNTS=true`,
and in production (`NODE_ENV=production`) seeding is skipped unless
`SEED_DEMO_IN_PRODUCTION=true` is also set — only do that for a public,
throwaway demo with no real data, and remove `SEED_DB` from production
env. The client's quick demo login only exists in builds made with
`VITE_PUBLIC_DEMO=true` (default off). For a real deployment, register
normally (public registration can only create `user`/`provider` accounts)
and promote an admin directly in the database.

---

## 🔐 Security

- Passwords hashed with **bcrypt** (10 salt rounds)
- Auth via **JWT** (7-day expiry by default)
- **Rate limiting** on all `/api/auth` routes
- **Helmet** security headers on all responses
- **CORS** restricted to frontend origin
- `.env` files excluded from version control

---

## 🗺️ API Endpoints

```
POST   /api/auth/register              Register new user
POST   /api/auth/login                 Login + get JWT
GET    /api/auth/me                    Get current user (protected)

GET    /api/services                   List all services
GET    /api/services/:id               Get service by ID
GET    /api/categories                 List all categories

POST   /api/bookings                   Create booking (protected)
GET    /api/bookings/my                Get user's bookings (protected)
GET    /api/bookings/:id               Get booking by ID (protected)
PATCH  /api/bookings/:id/status        Update booking status (protected)

POST   /api/reviews                    Submit review (protected)

GET    /api/admin/providers/pending    Pending verifications (admin)
PATCH  /api/admin/providers/:id/verify Approve/reject provider (admin)
GET    /api/admin/disputes             List disputes (admin)
PATCH  /api/admin/disputes/:id/resolve Resolve dispute (admin)
```

---

## 🚀 Deployment

| Service | Platform | URL |
|---------|----------|-----|
| Frontend | Vercel | https://servicebook-97f5qqwbq-shree-svgs-projects.vercel.app |
| Backend | Render | https://servicebook-cbra.onrender.com |
| Database | MongoDB Atlas | Cloud hosted |

---

## 👨‍💻 Author

**Shree** — B.Tech @ VIT Chennai

[![GitHub](https://img.shields.io/badge/GitHub-Shree--svg-181717?style=flat&logo=github)](https://github.com/Shree-svg)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=flat&logo=linkedin)](https://linkedin.com)

---

<div align="center">
  <sub>Built with ☕ and way too many terminal tabs.</sub>
</div>
