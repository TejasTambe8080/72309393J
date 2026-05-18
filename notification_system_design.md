# System Design & Architectural Specification

This document explains the design and implementation decisions used in the notification system project.

---

## Architectural Layout

The main challenge while designing this system was handling large numbers of notifications efficiently without slowing down the application.

To improve scalability and maintain performance, the project uses pagination, optimized database indexes, queue-based background processing, and modular backend architecture.

```
[React App (Client)] ──(JWT Authenticated REST)──> [Express API Layer]
                                                          │
                    ┌─────────────────────────────────────┴─────────────────────────────────────┐
                    ▼ (Sync Path)                                                               ▼ (Async Path)
             [Prisma Client]                                                            [BullMQ Producer]
                    │                                                                           │
                    ▼                                                                           ▼
             [SQLite / Postgres]                                                         [Redis Server]
      (Optimized Indexes & Pagination)                                                          │
                                                                                                ▼
                                                                                         [Queue Workers]
```

### Core Technologies & Layout:
1. **Decoupled Architecture**: The project follows a simple Repository-Service-Controller layout. Routers handle requests, controllers process inputs, services handle business logic, and repositories interface with Prisma.
2. **Database Choice**: The system uses SQLite locally for a simple, zero-dependency setup during development, while remaining fully compatible with PostgreSQL for production deployments.
3. **Queue Processing**: To avoid blocking the Express event loop during bulk operations, BullMQ + Redis are used to process notification jobs asynchronously in the background.

---

## Database Schema & Composite Indexes

Below is the database schema defined in `schema.prisma`:

```prisma
model Student {
  id        Int            @id @default(autoincrement())
  rollNo    String         @unique
  email     String         @unique
  name      String
  notifs    Notification[]
}

model Notification {
  id        Int      @id @default(autoincrement())
  studentId Int
  student   Student  @relation(fields: [studentId], references: [id])
  type      String   // 'EVENT', 'RESULT', 'PLACEMENT'
  title     String
  message   String
  isRead    Boolean  @default(false)
  priority  Int      @default(1) // 0: Low, 1: Medium, 2: High
  createdAt DateTime @default(now())

  @@index([studentId, isRead, createdAt])
  @@index([studentId, type, createdAt])
}
```

### Composite Indexes
Composite indexes were added to improve query performance for unread notifications, filtering, and pagination.

* **Index 1**: `@@index([studentId, isRead, createdAt])`  
  Optimizes the dashboard view looking for unread notifications for a specific student, sorted by date.
* **Index 2**: `@@index([studentId, type, createdAt])`  
  Improves performance when filtering notifications by category.

---

## Frontend Layout

The frontend was designed to be clean, responsive, and easy to use.

### Features:
1. **Student Selector Gate**: A simple student selector on the login screen lets you select a seeded student profile, fetch a JWT token, and enter the dashboard to view their notifications.
2. **Dashboard Views**: The dashboard features unread notification badges, filter dropdowns, paginated lists, and "Mark as Read" actions.
3. **Optimistic Updates**: Temporary states are used so marking an item as read updates the UI instantly while the backend request runs in the background.

---

## Queue System (BullMQ + Redis)

Asynchronous notification processing is handled by BullMQ.

### Design Decisions:
* **Exponential Backoff**: Jobs are configured to automatically retry with exponential delays on failures (e.g. email service downtime).
* **Worker Processing**: Standalone workers process jobs concurrently in the background.
* **Failure Handling**: Failed jobs after maximum retries are routed to a dead letter queue for inspection.

---

## Centralized Logging Middleware

All API routes, database queries, and background jobs are integrated with a centralized logging middleware.

1. **Request Tracking**: Logs HTTP methods, route paths, status codes, and durations.
2. **Queue Logging**: Records when queue workers start, complete, or fail processing jobs.
3. **Exception Logging**: Catches unhandled backend errors and formats logs.

---

## Important Design Decisions

- Prisma ORM was used to simplify database operations and maintain readable queries.
- Composite indexes were added to improve unread notification and pagination queries.
- BullMQ and Redis were used for asynchronous notification processing.
- Pagination was implemented to avoid loading large amounts of data at once.
- Logging middleware was integrated for API requests, queue workers, and error handling.
