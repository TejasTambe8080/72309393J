# 🔔 Campus Notification System

A highly scalable and modular full-stack notification management system designed for campus portals. This application utilizes **React.js (JSX) + Material UI** on the frontend, and a decoupled **Node.js + Express.js** backend backed by **Prisma ORM** with **SQLite** for instant local setup (and production support for **PostgreSQL**).

This project demonstrates software engineering best practices including:
* Robust Repository-Service-Controller architecture.
* Real-world asynchronous task processing using **BullMQ + Redis**.
* High-performance querying with compound database indexes and cursor-based pagination.
* Custom-built reusable logging middleware capturing request lifecycles and queue tasks.

---

## 🏗️ Architecture & E2E Workflow

The system is engineered using a clean separation of concerns:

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

1. **User Portal**: When loaded, users are greeted by a custom Glassmorphism Profile Selector. Logging in as any of the seeded students calls `/api/auth/login`, generates a signed JWT token, and unlocks the notifications dashboard.
2. **API Layer**: Requests are authenticated via JWT and logged globally by our logging middleware.
3. **Data Fetching**: The database controller parses pagination (`page`, `limit`) and filters (`type`, `isRead`) which are passed through the Service layer down to the Repository layer.
4. **Queue Worker**: BullMQ processes async background jobs, handling automated retries and a Dead Letter Queue (DLQ) for failed delivery tasks.

---

## 🚀 Instant Local Setup

Setting up the project locally is zero-dependency out of the box because it uses a pre-seeded SQLite database.

### 1. Prerequisite Checklist
* **Node.js** v18+ installed on your system.
* **Redis** (Optional: only required if you want to run the live background BullMQ queue worker).

### 2. Backend Setup
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd notification_app_be
   npm install
   ```
2. Create your `.env` file (SQLite is selected by default):
   ```env
   PORT=3000
   JWT_SECRET=campus_secret_key_2026
   LOG_LEVEL=debug
   ```
3. Generate the Prisma client:
   ```bash
   npx prisma generate
   ```
4. Run the database seed to inject students and custom notifications:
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

## 🗄️ Database Schema & Optimizations

We use **Prisma ORM** for query building. The SQLite/PostgreSQL schema consists of two primary models:

### 1. `Student`
Represents the target user of the notifications.
* `id` (Int, Primary Key)
* `rollNo` (String, Unique)
* `email` (String, Unique)
* `name` (String)

### 2. `Notification`
Represents sent notifications.
* `id` (Int, Primary Key)
* `studentId` (Int, Foreign Key to Student)
* `type` (String: `EVENT`, `RESULT`, `PLACEMENT`)
* `title` (String)
* `message` (String)
* `isRead` (Boolean)
* `priority` (Int: `0`=Low, `1`=Medium, `2`=High)
* `createdAt` (DateTime)

### ⚡ Query Optimizations
To support instantaneous sorting and filtering on millions of records, we designed highly optimized indexes inside `schema.prisma`:
* `@@index([studentId, isRead, createdAt])` — Optimizes dashboard views looking for a student's unread notifications sorted newest first.
* `@@index([studentId, type, createdAt])` — Accelerates filtering by event/placement type.

---

## 🔄 Queue Worker (BullMQ + Redis)

Background notifications are managed asynchronously using **BullMQ**.
* **Worker Execution**: `npm run queue:worker`
* **Handling Retries**: Configured with exponential backoff.
* **Dead Letter Queue (DLQ)**: Jobs failing more than 3 times are directed to the DLQ, emitting active logs for system operators to review.

---

## 📊 Centralized Logging Middleware

All API transactions and server states are funneled through a high-performance logger.
* Logs HTTP method, URL path, response status, and duration in milliseconds.
* Hooks into the global Express exception filter to intercept, format, and log server errors before responding to the client.
* Intercepts BullMQ processing and records connection issues or job execution failures directly to console/disk.