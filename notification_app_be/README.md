# 🔔 Campus Notification Backend

A modern, structured backend for the Campus Notification System built on **Node.js, Express.js, and Prisma ORM**.

---

## 🚀 Key Features

* 🏛️ **Service-Repository Design**: Clean separation of routes, controllers, business services, and database repositories.
* 📦 **SQLite Out of the Box**: Instantly runnable locally without installing PostgreSQL or complex databases.
* 🔐 **Token-based Authentication**: Secure endpoints guarded by JSON Web Tokens (JWT).
* 🔄 **BullMQ Background Processing**: Decoupled asynchronous notification creation with job retries.
* 📊 **Structured Logging**: Reusable centralized logging capturing full lifecycle traces of HTTP requests and queue tasks.

---

## 📂 Project Structure

```
src/
├── config/          # Configurations (db, jwt, redis)
├── controllers/     # Route controller handlers
├── middleware/      # Authentication and logging middlewares
├── queue/           # BullMQ job definition & worker processing
├── repositories/    # Database queries (Prisma)
├── routes/          # Express routing
├── services/        # Business logic layers
├── utils/           # Helper functions & logger definition
├── app.js           # App initialization
└── server.js        # Main server entrypoint
```

---

## 🔌 API Endpoints

### 🔐 Authentication Router
* `POST /api/auth/login` — Login as a student using their unique `rollNo`.
* `GET /api/auth/students` — Retrieve all seeded student profiles for easy selector frontend switching.

### 🔔 Notification Router
* `GET /api/notifications` — Retrieve notifications for the authenticated student.
  * *Query params:* `page` (default 1), `limit` (default 10), `type` (`EVENT`, `RESULT`, `PLACEMENT`), `isRead` (`true`, `false`).
* `GET /api/notifications/unread-count` — Count current unread notifications.
* `PATCH /api/notifications/:id/read` — Mark a specific notification as read.
* `PATCH /api/notifications/read-all` — Mark all notifications for the logged-in student as read.

---

## 🛠️ Local Development Setup

1. Install backend dependencies:
   ```bash
   npm install
   ```
2. Setup environment keys:
   Create a `.env` file in the folder:
   ```env
   PORT=3000
   JWT_SECRET=campus_secret_key_2026
   LOG_LEVEL=debug
   ```
3. Generate the Prisma client:
   ```bash
   npx prisma generate
   ```
4. Run the seed script:
   ```bash
   node prisma/seed.js
   ```
5. Run the dev server:
   ```bash
   npm run dev
   ```
