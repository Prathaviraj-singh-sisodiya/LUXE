# LUXE Ecommerce

A full-featured ecommerce application built with **Node.js**, **Express**, and **EJS**.

## Features

- 🛍️ **Product Catalog** — 12 products across 4 categories (Electronics, Clothing, Accessories, Home)
- 🔍 **Search & Filter** — Filter by category, sort by price/rating/name
- 🛒 **Shopping Cart** — Add, update, remove items with AJAX updates
- 💳 **Checkout** — Multi-step checkout with address + payment (Card/PayPal/UPI)
- 📦 **Order Management** — View order history and individual order details
- 👤 **Auth System** — Sign up, sign in, sign out with session management
- 🔒 **Password Hashing** — bcryptjs
- ✅ **Form Validation** — Server-side validation with express-validator
- 📱 **Responsive Design** — Works on mobile, tablet, and desktop
- ⚡ **Flash Messages** — User feedback for all actions

## Tech Stack

- **Backend**: Node.js, Express 4
- **Views**: EJS templating
- **Auth**: express-session, bcryptjs
- **Validation**: express-validator
- **Storage**: In-memory (no database required)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the server

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

### 3. Open in browser

```
http://localhost:3000
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home page with featured products |
| `/products` | All products with filters |
| `/products/:id` | Product detail page |
| `/cart` | Shopping cart |
| `/checkout` | Checkout (requires auth) |
| `/checkout/orders` | Order history (requires auth) |
| `/auth/signup` | Create account |
| `/auth/signin` | Sign in |
| `/profile` | User profile |

## Notes

- Data is stored **in-memory** — it resets when the server restarts.
- To use a real database, replace `models/store.js` with MongoDB/PostgreSQL.
- For production, set a strong `SESSION_SECRET` environment variable.
- Card payment fields are UI-only — no real payment processing.
