# VyaparConnect — Backend (Server)

## Setup

```bash
npm install
```

## Configure `.env`

Copy `.env.example` to `.env` and fill in:
- `MONGO_URI` — your MongoDB Atlas connection string
- `JWT_SECRET` / `JWT_REFRESH_SECRET` — any random long strings
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`

## Run

```bash
npm run dev
```

Server starts on **http://localhost:5000**

## Seed Categories (one-time)

```
POST http://localhost:5000/api/categories/seed
```

## API Routes

- `/api/auth` — Register, Login, Refresh, Logout
- `/api/products` — CRUD, Feed, Search
- `/api/shops` — Profile, Nearby, Save Supplier
- `/api/orders` — Place, Track, Update Status
- `/api/conversations` — Chat (REST + Socket.io)
- `/api/reviews` — Create & Read Reviews
- `/api/categories` — List & Seed Categories
- `/api/admin` — Stats, Verify, Ban Users
