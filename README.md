# ProShop - MERN E-Commerce Platform

Full-stack E-commerce application built with MongoDB, Express, React, and Node.js.

## Features

- **Full-featured Shopping Cart**
- **Product Reviews and Ratings**
- **Top Products Carousel**
- **Product Pagination & Search**
- **User Profile with Orders**
- **Admin Product Management** (Add/Edit/Delete, Image Upload)
- **Admin User Management**
- **Admin Order Details** (Mark as Delivered)
- **Checkout Process** (Shipping, Payment Method, Order Summary)
- **Razorpay Integration**

## Tech Stack

- **Frontend**: React, Redux Toolkit, React Router, Tailwind CSS, Vite
- **Backend**: Node.js, Express, Mongoose, JWT, Multer
- **Database**: MongoDB Atlas

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB URI

### 1. Clone & Install Dependencies

```bash
# Install dependencies for both backend and frontend from root
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `backend` folder based on `backend/.env.example`:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

### 3. Run Locally

```bash
# Run both frontend and backend concurrently
npm run dev
```

- Flattened Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Deployment

### Backend (Render)

1.  Create a new Web Service on Render connected to your repo.
2.  **Root Directory**: `backend` (or leave empty and adjust build command).
    - If leaving empty:
        - **Build Command**: `npm install && cd backend && npm install`
        - **Start Command**: `npm run start --prefix backend`
    - **Easier Method**: Point Root Directory to `backend`.
        - **Build Command**: `npm install`
        - **Start Command**: `npm start`
3.  Add Environment Variables (MONGO_URI, JWT_SECRET, RAZORPAY_KEYS, etc.).

### Frontend (Vercel)

1.  Connect your repo to Vercel.
2.  **Root Directory**: `frontend`
3.  **Build Command**: `npm run build`
4.  **Output Directory**: `dist`
5.  **Environment Variables**:
    - Add any frontend specific env vars if needed (usually proxied to backend via `vite.config.js` in dev, but in prod you need to set `VITE_API_BASE_URL` if you change architecture). *Note: Current setup uses relative paths `/api/...` which assumes frontend and backend are on same domain or proxied. For Vercel + Render, you might need to update `vite.config.js` or `constants.js` to point to the Render URL.*

## Seed Database

You can import sample data:

```bash
cd backend
npm run data:import
```
