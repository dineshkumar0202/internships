# MultiEcommerce Platform - Architecture & Implementation Plan

## 1. Project Overview
A unified e-commerce platform combining B2C (Amazon), B2B (IndiaMART), Q-Commerce (Blinkit), C2C (OLX), and Services (Freelance), managed by a super admin dashboard.

**Design Style**: Futuristic, Glassmorphism, Neon Gradients, Premium Animations.

---

## 2. Tech Stack Recommendation (MERN)
- **Frontend**: React + TypeScript (Vite).
- **Styling**: Tailwind CSS (for structure) + Custom CSS Modules (for Glassmorphism/Neon effects) or styled-components.
- **State Management**: Redux Toolkit (complex global state for cart/auth) / Zustand.
- **Backend**: Node.js + Express.ts.
- **Database**: MongoDB (Mongoose).
- **Authentication**: JWT (JSON Web Tokens) with separate roles (User, B2B Seller, Freelancer, Admin).
- **Payments**: Stripe Connect (supports standard payments and splitting funds for marketplaces).
- **Real-time**: Socket.io (for Q-Commerce tracking and C2C chat).

---

## 3. Step-by-Step Flow

### A. B2C E-Commerce (Retail)
1.  **User**: Landing -> Search/Browse -> Product Detail -> Add to Cart -> Checkout -> Payment -> Order Placed.
2.  **Tracking**: Live order status updates.

### B. B2B Wholesale
1.  **Seller**: Register Business -> Verification -> Post Bulk Products (MOQ, Tiered Pricing).
2.  **Buyer**: B2B Dashboard -> Browse Categories -> Request Quote / Buy Bulk -> Negotiate (optional) -> Payment -> Invoice Generation.

### C. Q-Commerce (Quick Delivery)
1.  **User**: Set Location -> View Products in ~5km radius -> Add to Cart -> Quick Checkout -> Timer Starts (60 min).
2.  **Driver**: App receives order -> Pick up -> Live Map Tracking -> Delivery.

### D. C2C Marketplace (Resell)
1.  **Seller**: Post Ad (Photos, Desc, Price, Location) -> Review by Admin (Auto/Manual).
2.  **Buyer**: Browse listings near me -> Chat/Call Seller -> Meet & Deal (Cash/UPI/In-app).

### E. Freelancer Marketplace
1.  **Freelancer**: Create Profile -> Upload Portfolio -> Set Service Rates.
2.  **Client**: Search Services -> Chat/Book -> Escrow Payment -> Work Submission -> Release Payment.

---

## 4. Frontend Folder Structure (React/Vite)

```
src/
├── assets/             # Images, Global Icons, Fonts
├── components/
│   ├── common/         # Buttons, Inputs, Cards (Glassmorphism styles)
│   ├── layouts/        # Header, Sidebar, Footer
│   ├── b2c/            # Specific components for Retail
│   ├── b2b/            # Bulk order forms, Quote requests
│   ├── qcommerce/      # Live maps, Timers
│   ├── c2c/            # Chat widgets, Map view
│   ├── freelance/      # Portfolio grids, Gig cards
│   └── admin/          # Admin widgets (Charts, Tables)
├── context/            # AuthContext, ThemeContext
├── pages/
│   ├── auth/           # Login, Register (Multi-role)
│   ├── b2c/            # Home, ProductDetails, Cart
│   ├── b2b/            # Marketplace Home, Supplier Profile
│   ├── qcommerce/      # Storefront, OrderTracking
│   ├── c2c/            # Listings, CreateListing
│   ├── freelance/      # ServiceListing, FreelancerProfile
│   ├── user/           # Unified Dashboard (Orders, Chats)
│   └── admin/          # Super Admin Screens
├── services/           # API calls (axios instances)
├── store/              # Redux slices
├── styles/             # Global CSS, Tailwind Config
├── utils/              # Formatters, Helpers
└── App.tsx
```

---

## 5. Backend API List (Express Routes)

### Auth (`/api/auth`)
- `POST /register` (type: user, seller, freelancer)
- `POST /login`
- `GET /me`

### Products (`/api/products`)
- `GET /` (filter by type: b2c, b2b, qcomm)
- `GET /:id`
- `POST /` (Seller only - handles multiple images)
- `PUT /:id`

### C2C Listings (`/api/c2c`)
- `GET /` (Location based)
- `POST /create`
- `POST /contact/:id` (Initiate chat)

### Freelance (`/api/gigs`)
- `GET /` (Category wise)
- `POST /create`
- `POST /book`

### Orders (`/api/orders`)
- `POST /create`
- `GET /my-orders` (Returns categorized orders: B2C, B2B, QComm)
- `PUT /:id/status` (Admin/Seller update)

### Admin (`/api/admin`)
- `GET /stats` (Revenue, User counts)
- `PUT /verify-user` (For freelancers/B2B sellers)

---

## 6. Database Schema (MongoDB Collections)

### `Users`
- `_id`, `name`, `email`, `password`, `roles` (['user', 'admin', 'b2b_seller', 'freelancer']), `address`, `wallet_balance`.

### `Products`
- `_id`, `vendor_id`, `type` ('b2c', 'b2b', 'q_commerce'), `title`, `description`, `price`, `images` [], `stock`, `moq` (for B2B), `location` (for Q-Comm).

### `C2C_Listings`
- `_id`, `user_id`, `title`, `price`, `condition`, `location`, `images`, `status` (active/sold).

### `Freelance_Gigs`
- `_id`, `freelancer_id`, `title`, `category`, `price_starts_at`, `portfolio_images`, `rating`.

### `Orders`
- `_id`, `user_id`, `items` [], `total_amount`, `module_type` ('b2c', 'b2b', 'q_commerce', 'freelance'), `status`, `payment_status`.

---

## 7. Admin Dashboard Structure (5 Panels)
The sidebar will switch context based on the selected module.

1.  **Overview**: Global Revenue Chart, Total Users.
2.  **B2C Admin**: Manage Inventory, Process Retail Orders.
3.  **B2B Admin**: Verify Business Docs, Bulk Order Management.
4.  **Q-Comm Admin**: Live Map of Riders, Inventory per Dark Store.
5.  **C2C Admin**: Content Moderation, Dispute Resolution.
6.  **Freelance Admin**: KYC Verification, Escrow Disputes.

---

## 8. Payment Flow (Stripe)
1.  **Checkout**: User confirms cart.
2.  **Intent**: Backend creates Stripe PaymentIntent.
3.  **Frontend**: Uses `Stripe.js` to show card element.
4.  **Confirmation**: Webhook receives `payment_intent.succeeded`.
5.  **Split** (Optional): If B2B/Freelance, assume platform fee (10%) and transfer rest to Connected Account (Seller).

---

## 9. UI Style Guide (Glassmorphism & Futurist)
- **Background**: Dark, deep colours (Deep Navy: `#0a192f`, Black: `#000000`) with blurred colored orbs.
- **Cards**:
  ```css
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  ```
- **Text**: White with neon glows for headers (`text-shadow: 0 0 10px rgba(0,255,255,0.7)`).
- **Accents**: Neon Cyan (`#00f3ff`), Neon Pink (`#ff00ff`), Electric Purple (`#bc13fe`).
