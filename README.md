# VyaparConnect 🤝

**B2B Direct Trade Platform** — Connect business owners directly. No middleman. No commission.

A full-stack MERN application where shop owners can post new stock arrivals, discover suppliers, place structured orders, chat in real-time, and build trusted trade relationships.

---

## Features

- **Multi-language support** — English, Tamil (தமிழ்), Hindi (हिन्दी) from day one
- **Product feed** — Instagram-style scrolling of new arrivals with category filters
- **Geospatial discovery** — Find nearby suppliers using MongoDB 2dsphere indexes
- **Real-time chat** — Socket.io powered messaging with product sharing
- **Order management** — Full lifecycle: Pending → Confirmed → Dispatched → Delivered
- **Trust system** — Verified badges, star ratings, reviews (only after completed orders)
- **Admin panel** — User verification, ban management, platform analytics
- **Mobile-first design** — Built for Indian business owners on Android

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS, Redux Toolkit, RTK Query |
| Backend | Node.js, Express.js, Socket.io |
| Database | MongoDB with Mongoose |
| Auth | JWT (access + refresh tokens), bcrypt |
| i18n | react-i18next (6 namespaces × 3 languages) |
| Images | Multer → Cloudinary (auto-optimization) |
| Icons | Lucide React |

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier works)
- Cloudinary account (free tier works)

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd vyapar-connect
npm run install-all
```

### 2. Configure Environment

Edit `server/.env` with your actual credentials:

```env
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_secret_here
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
```

### 3. Seed Categories

After starting the server, hit this endpoint once:
```
POST http://localhost:5000/api/categories/seed
```

### 4. Run Development

```bash
npm run dev
```

This starts both the backend (port 5000) and frontend (port 5173) concurrently.

## Project Structure

```
vyapar-connect/
├── server/                    # Express.js backend
│   ├── config/                # DB, Cloudinary, Socket.io setup
│   ├── controllers/           # Route handlers (8 controllers)
│   ├── middleware/             # Auth, error handling, rate limiting
│   ├── models/                # MongoDB schemas (7 models)
│   ├── routes/                # API routes (8 route files)
│   └── utils/                 # Helpers (email, tokens, pagination)
├── client/                    # React frontend
│   ├── src/
│   │   ├── i18n/              # i18next configuration
│   │   ├── locales/           # Translation files (en, ta, hi)
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/             # Route pages
│   │   ├── features/          # Redux store & API slice
│   │   ├── hooks/             # Custom React hooks
│   │   ├── layouts/           # Page layouts
│   │   └── utils/             # Formatters & constants
└── package.json               # Root with dev scripts
```

## API Endpoints

| Group | Routes |
|-------|--------|
| Auth | POST register, login, refresh, logout, forgot/reset password |
| Products | GET feed, search, shop products; POST/PUT/DELETE CRUD |
| Shops | GET profile, nearby; PUT update; POST/DELETE save supplier |
| Orders | POST place; GET my/received; PUT status/cancel |
| Chat | GET conversations, messages; POST start conversation |
| Reviews | POST create; GET shop reviews |
| Categories | GET all; POST create/seed; PUT update |
| Admin | GET stats, users; PUT verify/ban |

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Green | `#1B6B3A` | Headers, buttons, brand identity |
| Secondary Orange | `#F57C00` | Accents, badges, notifications |
| Background | `#F5F5F5` | Page background |
| Surface | `#FFFFFF` | Cards, modals |

## License

MIT
