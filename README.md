# 🔔 Campus Notification System

A full-stack notification management system designed for campus portals. This application is built using **React.js (JSX) + Material UI** on the frontend, and a modular **Node.js + Express.js** backend backed by **Prisma ORM** with **SQLite** for a simple local setup (with PostgreSQL compatibility for production).

---

## 🏗️ Architecture & Flow

The system is designed with a clean separation of concerns:

```
  USER BROWSER
       │
       ▼
 ┌───────────┐      HTTP REST      ┌───────────────┐
 │   React   │ ──────────────────> │    Express    │
 │ Frontend  │ <────────────────── │    Backend    │
 └───────────┘                     └───────────────┘
                                           │
                        ┌──────────────────┴──────────────────┐
                        ▼                                     ▼
                ┌───────────────┐                     ┌───────────────┐
                │    Prisma     │                     │    BullMQ     │
                │   (SQLite)    │                     │  (Redis/DLQ)  │
                └───────────────┘                     └───────────────┘
```

1. **Student Selection**: When opened, the user can select a seeded student profile. This fetches a JWT token and opens the dashboard for that specific student.
2. **API Layer**: Requests are authenticated via JWT and logged globally by our logging middleware.
3. **Database Queries**: The backend controller handles pagination (`page`, `limit`) and filters (`type`, `isRead`) which are passed through the Service layer down to the Repository layer.
4. **Queue Worker**: BullMQ processes async background jobs, handling automated retries and a Dead Letter Queue (DLQ) for failed tasks.

---

## 🚀 Local Setup Instructions

Setting up the project locally is simple because it uses a pre-seeded SQLite database.

### 1. Prerequisites
* **Node.js** v18+ installed on your system.
* **Redis** (Optional: only required if running the background BullMQ queue worker).

### 2. Backend Setup
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd notification_app_be
   npm install
   ```
2. Create your `.env` file (SQLite is used by default):
   ```env
   PORT=3000
   JWT_SECRET=campus_secret_key_2026
   LOG_LEVEL=debug
   ```
3. Generate the Prisma client:
   ```bash
   npx prisma generate
   ```
4. Run the database seed to inject students and notifications:
   ```bash
   node prisma/seed.js
   ```
5. Start the Express backend:
   ```bash
   npm run dev
   ```
   The API will listen at `http://localhost:3000`.

### 3. Frontend Setup
1. Open a second terminal window and navigate to the frontend folder:
   ```bash
   cd notification_app_fe
   npm install
   ```
2. Start the Vite dev server:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to **`http://localhost:5173/`**.

---

## 🗄️ Database Schema & Composite Indexes

The project uses Prisma ORM to connect to the database. The schema consists of two primary models:

### 1. `Student`
* `id` (Int, Primary Key)
* `rollNo` (String, Unique)
* `email` (String, Unique)
* `name` (String)

### 2. `Notification`
* `id` (Int, Primary Key)
* `studentId` (Int, Foreign Key to Student)
* `type` (String: `EVENT`, `RESULT`, `PLACEMENT`)
* `title` (String)
* `message` (String)
* `isRead` (Boolean)
* `priority` (Int: `0`=Low, `1`=Medium, `2`=High)
* `createdAt` (DateTime)

### ⚡ Composite Indexes
Composite indexes were added to improve query performance for unread notifications, filtering, and pagination:
* `@@index([studentId, isRead, createdAt])` — Optimizes dashboard views looking for a student's unread notifications sorted newest first.
* `@@index([studentId, type, createdAt])` — Improves performance when filtering notifications by category.

---

## 🔄 Queue Worker (BullMQ + Redis)

Background notifications are managed asynchronously using **BullMQ**.
* **Worker Execution**: `npm run queue:worker`
* **Handling Retries**: Configured with exponential backoff on failures.
* **Dead Letter Queue (DLQ)**: Jobs failing multiple times are directed to the DLQ.

---

## 📊 Centralized Logging Middleware

All API transactions and server states are logged using a centralized logging middleware:
* Logs HTTP methods, route paths, status codes, and execution durations.
* Handles global Express error middleware to catch and format logs.
* Records BullMQ tasks and worker errors.