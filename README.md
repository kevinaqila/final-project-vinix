# Vinix (FinancePro) — Financial Freelance Marketplace

![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-5-433E38?style=flat-square)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-4-010101?style=flat-square&logo=socketdotio&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-Media-3448C5?style=flat-square&logo=cloudinary&logoColor=white)

A full-stack freelance marketplace platform built specifically for financial services (financial reporting, tax consulting, internal audits, bookkeeping, and advisory). It connects clients seeking financial expertise with vetted freelancers through an end-to-end workflow—from service discovery and ordering to deliverable submission, real-time messaging, reviews, and freelancer wallet withdrawals.

---

## Key Features

- **Authentication & Role-Based Access**: JWT-based authentication with separate onboarding flows, dashboards, and protected routes for **Clients** and **Freelancers**.
- **Service Marketplace**: Freelancers can create, edit, and manage financial service listings; clients can browse, filter, and inspect service details.
- **Order Lifecycle Management**: Full order workflow covering checkout, freelancer acceptance, deliverable file uploads, revision/approval, and completion.
- **Wallet & Withdrawal System**: Escrow-style freelancer balance tracking, total earnings summary, and bank withdrawal requests with automatic fee calculation.
- **Real-Time Messaging**: Order-scoped client–freelancer chat powered by Socket.io.
- **Reviews & Ratings**: Verified client reviews and star ratings on completed services.
- **Cloud File Uploads**: Media and deliverable uploads handled via Multer and Cloudinary.

---

## Tech Stack

### Frontend
- **React 19** + **Vite**
- **React Router v7** (role-guarded routing)
- **Zustand** (state management)
- **Tailwind CSS v4** (responsive UI)
- **Axios** (HTTP client with auth & error interceptors)
- **Lucide React** & **React Hot Toast**

### Backend
- **Node.js** + **Express 5**
- **MongoDB** + **Mongoose**
- **JWT** (`jsonwebtoken`) & **bcryptjs**
- **Socket.io** (real-time messaging)
- **Multer** + **Cloudinary** (file storage)
- **Nodemailer** (email notifications)

---

## Project Structure

```text
financepro/
├── backend/
│   ├── api/
│   │   └── cron/           # Scheduled withdrawal jobs
│   ├── src/
│   │   ├── controllers/    # Route handlers (auth, user, service, order, review, wallet, message)
│   │   ├── lib/            # DB connection, Cloudinary, Multer, JWT utilities
│   │   ├── middleware/     # JWT auth, role guards, file upload middleware
│   │   ├── models/         # Mongoose schemas
│   │   └── routes/         # Express API route definitions
│   ├── server.js           # Express + Socket.io entry point
│   ├── vercel.json         # Vercel deployment config
│   └── package.json
├── frontend/
│   ├── public/             # Static assets
│   ├── src/
│   │   ├── components/     # Reusable UI, layouts, route guards, skeletons
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Axios instance & interceptors
│   │   ├── pages/          # Landing, auth, onboarding, dashboards, marketplace, orders, wallet, chat
│   │   ├── store/          # Zustand stores
│   │   ├── App.jsx         # Route definitions
│   │   └── main.jsx        # React entry point
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## Getting Started

### Prerequisites
- **Node.js** v18+
- **MongoDB** (local instance or MongoDB Atlas)
- **Cloudinary** account (for image and deliverable uploads)

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd financepro
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```
Update `backend/.env` with your MongoDB URI, `JWT_SECRET`, Cloudinary credentials, and optional SMTP/email settings, then start the server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
```
Set `VITE_API_URL` in `frontend/.env` to your backend URL (defaults to `http://localhost:5050`), then start the dev server:
```bash
npm run dev
```
The frontend will be available at `http://localhost:5173`.

---

## API Overview

| Module | Base Path | Key Endpoints |
| :--- | :--- | :--- |
| **Auth** | `/api/auth` | `POST /signup`, `POST /login`, `POST /logout`, `GET /verify` |
| **Users** | `/api/user` | Profile management, onboarding completion, public profiles |
| **Services** | `/api/services` | `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` |
| **Orders** | `/api/orders` | Create order, list user orders, accept, submit deliverables, approve |
| **Reviews** | `/api/reviews` | Fetch service reviews, submit review for completed orders |
| **Wallet** | `/api/wallet` | `GET /balance`, `POST /withdraw`, withdrawal history |
| **Messages** | `/api/messages` | Conversation list, order message history, send message |

---

## License

This project is licensed under the **ISC License**.
