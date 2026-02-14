# Turf Booking System

A full-stack turf (sports ground) booking platform with **Nilgiri College Turf** support, admin panel, mobile app, and REST API.

## Project Structure

```
Vivek/
├── apps/
│   ├── admin-panel/     # React + Vite + MUI admin dashboard
│   └── mobile-app/      # Flutter mobile app (Windows, Android)
├── server/              # Node.js + Express + MongoDB backend
├── shared/              # Shared types and validators
├── docs/                # Documentation
└── scripts/             # Utility scripts
```

## Quick Start

### Prerequisites

- **Node.js** 18+ and npm
- **MongoDB** (local or Atlas)
- **Flutter** (for mobile app)

### 1. Backend (Server)

```bash
cd server
npm install
```

Create a `.env` file (copy from `.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/turf-booking
JWT_SECRET=your-secret-key
```

Start the server:

```bash
npm run dev
```

- Server runs at **http://localhost:5000**
- On first run, seeds **admin user** and **Nilgiri College Turf** automatically

### 2. Admin Panel

```bash
cd apps/admin-panel
npm install
npm run dev
```

Admin panel: **http://localhost:3000**

### 3. Mobile App

```bash
cd apps/mobile-app
flutter pub get
flutter run -d windows
# or: flutter run -d chrome (for web)
# or: flutter run (for Android)
```

---

## Default Login Credentials

| App   | Email           | Password |
|-------|-----------------|----------|
| Admin | admin@gmail.com | 123456   |

---

## Turfs

**Nilgiri College Turf** is seeded automatically:

- **Name:** Nilgiri College Turf
- **Location:** Nilgiri College, The Nilgiris
- **Price:** ₹500/hour

---

## Booking Flow (Mobile App)

1. **Login / Signup** – Create account or sign in
2. **Browse Turfs** – View available turfs (including Nilgiri College)
3. **Select Turf** – Tap to open booking
4. **Person Form** – Enter full name, email, phone (required)
5. **Choose Date** – Date picker
6. **Choose Time** – Hour slots (6:00–21:00)
7. **Proceed to Payment** – Lock the slot
8. **Payment Page** – Booking summary, payment method (Cash/UPI/Card/Online)
9. **Confirm & Pay** – Booking confirmed

---

## Mobile App Features

- **Turfs** – Browse and book turfs
- **My Bookings** – View booking history, tap to see full details
- **Guidelines** – Turf rules, contact numbers (Booking: 9876543210, Support: 9876543211)
- **Profile** – Edit name, email, phone; logout

---

## Admin Panel Features

- **Dashboard** – Total turfs, bookings today, revenue
- **Turfs** – List all turfs
- **Bookings** – All bookings with customer, phone, date, time, payment, amount, status
- **View Details** – Click a booking row to see full details (person, phone, etc.)

---

## API Endpoints

Base URL: `http://localhost:5000/api`

### Auth

| Method | Endpoint        | Description   |
|--------|-----------------|---------------|
| POST   | `/auth/login`   | Login         |
| POST   | `/auth/signup`  | Create account|

### Turfs

| Method | Endpoint        | Description            |
|--------|-----------------|------------------------|
| GET    | `/turfs`        | List all turfs         |
| GET    | `/turfs/nearby?lat=&lng=` | Turfs near location |

### Bookings

| Method | Endpoint              | Description        |
|--------|-----------------------|--------------------|
| GET    | `/bookings`           | List all bookings  |
| POST   | `/bookings/lock`      | Lock a slot        |
| POST   | `/bookings/confirm/:id` | Confirm payment  |

---

## Fixing Common Errors

### "Unexpected character" / HTML instead of JSON

- Ensure the **backend is running** on port 5000
- Ensure the API base URL is correct (`http://localhost:5000/api` for admin, `http://127.0.0.1:5000/api` for Windows desktop)
- 404 routes now return JSON `{ "message": "Not found" }` instead of HTML

### MongoDB connection failed

- Start MongoDB: `mongod` or use MongoDB Atlas
- Set `MONGO_URI` in `.env`

### Flutter isolate error

- Ensure `main.dart` has a proper `main()` and `runApp()`
- Run `flutter clean` then `flutter pub get`

---

## Environment Variables

### Server (`.env`)

| Variable   | Required | Description                  |
|------------|----------|------------------------------|
| PORT       | No       | Server port (default: 5000)  |
| MONGO_URI  | Yes      | MongoDB connection string    |
| JWT_SECRET | Yes      | Secret for JWT tokens        |

---

## Scripts

### Server
- `npm run dev` – Start with hot reload
- `npm run build` – Compile TypeScript
- `npm start` – Run production build

### Admin Panel
- `npm run dev` – Vite dev server
- `npm run build` – Production build

### Mobile App
- `flutter run -d windows` – Run on Windows
- `flutter build windows` – Build Windows exe

---

## Tech Stack

- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt
- **Admin Panel:** React 18, Vite, Material UI, React Router
- **Mobile:** Flutter, go_router, shared_preferences, google_fonts
