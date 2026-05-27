# Starry Beads ✨

A full-stack MERN store for handmade beaded jewellery, bags & gift boxes. Pink, girly, and unapologetically cartoony — inspired by the mobile UI of sparklesbyash.store.

**Stack:** MongoDB · Express · React (Vite) · Node.js · Mongoose · JWT · React Router · Context API

## Categories
Beaded bags · Gift boxes · Bracelets · Anklets · Chains · Beaded keychains

## Project structure

```
starry beads/
├── server/                # Express + MongoDB API
│   ├── config/db.js
│   ├── models/            # Product, User, Order
│   ├── controllers/       # products, orders, auth
│   ├── routes/
│   ├── middleware/auth.js # JWT protect + admin
│   ├── seed.js            # 24 dummy products across all 6 categories
│   ├── server.js
│   └── .env.example
└── client/                # React (Vite) frontend
    ├── src/
    │   ├── api/api.js     # axios wrapper
    │   ├── context/CartContext.jsx
    │   ├── components/    # Navbar, Sidebar, Hero, ProductCard, Footer, etc.
    │   ├── pages/         # Home, Shop, ProductDetail, Cart, Checkout, …
    │   ├── App.jsx
    │   └── index.css      # Full pink/cartoony theme
    └── vite.config.js     # proxies /api → http://localhost:5000
```

## Prerequisites

- **Node.js 18+**
- **MongoDB** — either:
  - Local install (`mongodb://127.0.0.1:27017`), OR
  - Free MongoDB Atlas cluster (paste connection string into `.env`)

## Setup

Server and client are independent — each has its own `package.json`. Open **two terminals**.

### 1. Install dependencies

```bash
# terminal 1
cd "starry beads/server"
npm install

# terminal 2
cd "starry beads/client"
npm install
```

### 2. Configure environment

```bash
cd server
cp .env.example .env
#   then edit .env and set MONGO_URI + JWT_SECRET
```

### 3. Seed dummy products (24 items across all 6 categories)

```bash
cd server
npm run seed
```

### 4. Run

```bash
# terminal 1 — backend
cd server
npm run dev       # nodemon on http://localhost:5000

# terminal 2 — frontend
cd client
npm run dev       # vite on http://localhost:5173
```

- API: http://localhost:5000  (health check: `/api/health`)
- Web: http://localhost:5173

The Vite dev server proxies `/api` → `http://localhost:5000`, so the frontend talks to the backend without any extra CORS setup.

## API endpoints

| Method | Route                       | Auth         | Purpose                        |
| ------ | --------------------------- | ------------ | ------------------------------ |
| GET    | `/api/health`               | —            | Health check                   |
| GET    | `/api/products`             | —            | List products (`?category=`, `?search=`, `?sort=`, `?limit=`) |
| GET    | `/api/products/categories`  | —            | Get the 6 fixed categories     |
| GET    | `/api/products/:id`         | —            | Product detail                 |
| POST   | `/api/products`             | admin        | Create                         |
| PUT    | `/api/products/:id`         | admin        | Update                         |
| DELETE | `/api/products/:id`         | admin        | Delete                         |
| POST   | `/api/orders`               | —            | Place order (guest checkout)   |
| GET    | `/api/orders/:id`           | —            | Get one order                  |
| GET    | `/api/orders`               | admin        | List all orders                |
| POST   | `/api/auth/register`        | —            | Sign up (returns JWT)          |
| POST   | `/api/auth/login`           | —            | Log in (returns JWT)           |
| GET    | `/api/auth/me`              | user         | Current user profile           |

To promote a user to admin, set `isAdmin: true` on their document in Mongo.

## Features

**Frontend**
- Sticky navbar with hamburger menu + cart badge
- Slide-out sidebar (Home / Shop All accordion / Explore / Contact / About / Login)
- Hero with cartoony stickers, brand display font (Pacifico)
- Category grid (6 fixed categories)
- Animated marquee strip
- New Arrivals (live from API)
- "Our Vibe" stats block
- Cartoon-bordered testimonial cards
- FAQ accordion
- Pastel-pink footer with newsletter subscribe
- Shop page with category sidebar + sort
- Product detail with qty stepper
- Cart with line totals, free shipping threshold (Rs. 3000+)
- Checkout form → POST /api/orders
- Order success page
- Auth pages (login / register, JWT persisted in localStorage)
- Fully responsive mobile-first design

**Backend**
- Mongoose models for Product, User (bcrypt-hashed password), Order
- Order auto-calculates totals server-side (never trust the client)
- JWT auth + admin role gate
- CORS, morgan logging, centralized error handler

## Dummy images

The seed script and components use [picsum.photos](https://picsum.photos) placeholder URLs. Swap the `image` field on products with real CDN URLs whenever you're ready.

## Notes

- The cart is stored in `localStorage` (key `sb_cart_v1`) so it survives reloads.
- The Vite dev server proxies `/api` → `http://localhost:5000` so you don't need to configure CORS for local dev.
- In production, set `CLIENT_ORIGIN` in `server/.env` to your deployed frontend URL.

---

## Deploy to Vercel (whole repo)

The repo is pre-configured to deploy the **entire MERN app** as a single Vercel project:
- React app is built statically into `client/dist`
- Express API is wrapped as a Vercel **serverless function** at `api/index.js`
- Both live on the same domain — frontend hits `/api/*` with no CORS setup needed

### Files that make this work

| File              | Purpose                                                              |
| ----------------- | -------------------------------------------------------------------- |
| `vercel.json`     | Build command, output directory, `/api/*` rewrites to the function   |
| `package.json`    | Root deps for the serverless function (express, mongoose, etc.)      |
| `api/index.js`    | Vercel function entry — calls `connectDB()` then hands off to Express|
| `server/app.js`   | Express app definition (no `listen`), imported by both local + Vercel|
| `server/server.js`| Local dev entry — connects DB and listens on `:5000`                 |

### 1. Push to GitHub

```bash
cd "starry beads"
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<you>/starry-beads.git
git push -u origin main
```

> `.gitignore` already excludes `node_modules` and `.env`, so secrets stay out.

### 2. Import the repo on Vercel

1. Go to https://vercel.com/new
2. Pick your `starry-beads` repo
3. **Framework Preset:** *Other* (Vercel auto-detects `vercel.json`)
4. Leave Root Directory as `./`
5. Don't override Build / Output settings — `vercel.json` handles them

### 3. Add environment variables in Vercel

In **Project → Settings → Environment Variables**, add (for *Production* + *Preview*):

| Key             | Value                                                      |
| --------------- | ---------------------------------------------------------- |
| `MONGO_URI`     | Your Atlas connection string (with `/starry_beads` db name)|
| `JWT_SECRET`    | A long random string                                       |
| `CLIENT_ORIGIN` | `*` (or your custom domain once you set one)               |

### 4. Whitelist Vercel IPs in MongoDB Atlas

Atlas → **Network Access** → **Add IP Address** → `0.0.0.0/0` (Allow Access from Anywhere). Serverless cold starts come from rotating IPs, so a specific allowlist isn't practical on the hobby plan.

### 5. Seed the production DB

Easiest way: run the seed locally pointing at the same Atlas URI.

```bash
cd server
# temporarily put the Atlas URI in server/.env
npm run seed
```

### 6. Deploy

Vercel auto-builds on `git push`. The first build will:
1. Install root deps (for the serverless function)
2. Run `npm run vercel-build` → installs client deps + builds Vite
3. Bundle `api/index.js` (+ everything it imports from `server/`)

After it goes green, visit your `*.vercel.app` URL. The home page loads, `/api/health` returns `{ok: true}`, and the Shop page pulls real products from Atlas.

### Local dev still works exactly the same

The refactor is backwards-compatible:
```bash
# terminal 1
cd server && npm run dev
# terminal 2
cd client && npm run dev
```
