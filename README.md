# Turf Booking System

A full-stack turf (sports ground) booking platform with an admin panel, mobile app, and REST API.

## Project Structure

```
Vivek/
├── apps/
│   ├── admin-panel/     # React + Vite + MUI admin dashboard
│   └── mobile-app/      # Flutter mobile app
├── server/              # Node.js + Express + MongoDB backend
├── shared/              # Shared types and validators
├── docs/                # Documentation
└── scripts/             # Utility scripts
```

## Quick Start

### Prerequisites

- **Node.js** 18+ and npm
- **MongoDB** (local or Atlas)
- **Flutter** (for mobile app only)

### 1. Backend (Server)

```bash
cd server
npm install
```

Create a `.env` file (or copy from `.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/turf-booking
JWT_SECRET=your-secret-key
```

Start the server:

```bash
npm run dev
```

Server runs at **http://localhost:5000**

### 2. Admin Panel

```bash
cd apps/admin-panel
npm install
npm run dev
```

Admin panel runs at **http://localhost:3000**

### Default Login Credentials

| Email           | Password |
|-----------------|----------|
| admin@gmail.com | 123456   |

---

## API Endpoints

Base URL: `http://localhost:5000/api`

### Auth

| Method | Endpoint       | Description  |
|--------|----------------|--------------|
| POST   | `/auth/login`  | Admin login  |

**Request body:**
```json
{
  "email": "admin@gmail.com",
  "password": "123456"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Turfs

| Method | Endpoint  | Auth | Description     |
|--------|-----------|------|-----------------|
| GET    | `/turfs`  | Yes  | List all turfs  |

### Bookings

| Method | Endpoint   | Auth | Description       |
|--------|------------|------|-------------------|
| GET    | `/bookings`| Yes  | List all bookings |

---

## Admin Panel Features

- **Dashboard** – Overview stats (turfs, bookings, revenue)
- **Turfs** – Manage turf listings
- **Authentication** – Protected routes, JWT-based login

---

## Environment Variables

### Server (`.env`)

| Variable   | Required | Description                    |
|------------|----------|--------------------------------|
| PORT       | No       | Server port (default: 5000)    |
| MONGO_URI  | Yes      | MongoDB connection string      |
| JWT_SECRET | Yes      | Secret for signing JWT tokens  |

---

## Scripts

### Server
- `npm run dev` – Start with hot reload
- `npm run build` – Compile TypeScript
- `npm start` – Run production build

### Admin Panel
- `npm run dev` – Start Vite dev server
- `npm run build` – Production build
- `npm run preview` – Preview production build

---

## Tech Stack

- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, Zod
- **Admin Panel:** React 18, Vite, Material UI, React Router
- **Mobile:** Flutter
