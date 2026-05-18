# 🔔 Notification System

A full stack notification system built using React.js, Node.js, Express.js, PostgreSQL, and Prisma ORM.

This project was developed as part of a full stack assessment. The main focus was to build a clean and scalable notification management system with features like filtering, pagination, queue-based processing, logging middleware integration, and optimized database queries.

---

# 📌 Features

- Notification dashboard
- Read and unread notification tracking
- Filter notifications by type
- Pagination support
- Mark notification as read
- Unread notification count
- Queue-based notification processing using BullMQ
- Logging middleware integration
- Responsive UI using Material UI
- PostgreSQL database with Prisma ORM
- Error handling and API validation

---

# 🏗️ Project Architecture

The project follows a simple modular architecture.

Frontend:
- React.js
- Material UI
- Axios

Backend:
- Node.js
- Express.js
- Prisma ORM

Database:
- PostgreSQL

Queue Processing:
- BullMQ + Redis

Logging:
- Reusable centralized logging middleware

---

# 🚀 Setup Instructions

## 1. Clone Repository

```bash
git clone <your-repository-url>
cd notification-system


cd notification_app_be
npm install


DATABASE_URL=your_postgresql_database_url
JWT_SECRET=your_secret_key
REDIS_URL=your_redis_url
PORT=3000

Run Prisma migration:

npx prisma migrate dev

Start backend server:

npm run dev

Backend runs on:

http://localhost:3000
Frontend Setup
cd notification_app_fe
npm install
npm run dev

Frontend runs on:

http://localhost:5173
🔌 API Endpoints

Base URL:

http://localhost:3000/api/notifications
Method	Endpoint	Description
GET	/	Get notifications
GET	/unread-count	Get unread count
GET	/:id	Get single notification
PATCH	/:id/read	Mark notification as read
PATCH	/read-all	Mark all notifications as read
🗄️ Database Design

The project uses PostgreSQL with Prisma ORM.

Main Models:

Student
Notification

Notification fields:

title
message
type
isRead
createdAt
studentId

Notification types:

Event
Result
Placement

Composite indexes are used for:

unread notification queries
filtering
pagination
sorting by createdAt
🔄 Queue Processing

BullMQ and Redis are used for asynchronous notification processing.

Features:

retry failed jobs
queue logging
background processing
scalable worker architecture

This helps improve performance when handling large numbers of notifications.

📊 Logging Middleware

A reusable centralized logging middleware is implemented for:

API request logging
error logging
queue worker logging
frontend API error logging

Features:

token-based authentication
retry failed logs
centralized logger utility
async-safe logging
📱 Frontend Features
Responsive Material UI dashboard
Notification cards
Unread badge
Filter dropdown
Pagination
Loading states
Empty states
API error handling
⚡ Database Optimization

The database schema uses composite indexes to improve:

pagination performance
unread notification queries
filtering by notification type
sorting operations

Prisma ORM is used to keep queries clean and maintainable.

📁 Project Structure
notification_system/

├── logging_middleware/
├── notification_app_be/
├── notification_app_fe/
├── notification_system_design.md
└── README.md
🧪 Testing

Backend:

npm run dev

Frontend:

npm run dev

Queue Worker:

npm run queue:worker

Prisma Studio:

npx prisma studio
📚 Technologies Used

Frontend:

React.js
Material UI
Axios
Vite

Backend:

Node.js
Express.js
Prisma ORM

Database:

PostgreSQL

Queue:

BullMQ
Redis

Authentication:

JWT

Logging:

Pino Logger
✅ Project Status
Frontend completed
Backend completed
PostgreSQL integrated
Prisma integrated
Queue worker implemented
Logging middleware integrated
Pagination and filtering implemented
Responsive UI completed
📌 Future Improvements
Real-time notifications using WebSockets
Email notification support
Admin dashboard
Notification scheduling
Advanced analytics
👨‍💻 Author

Tejas Tambe