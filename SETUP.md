# Complete Setup Guide (Pure JavaScript)

## Project Overview

This is a **production-grade notification system** built with **pure JavaScript**:
- Backend: Node.js + Express (CommonJS)
- Frontend: React + Vite (JSX)
- Database: PostgreSQL + Prisma
- Queue: BullMQ + Redis
- Logging: Pino

**No TypeScript. No build compilation. Direct execution.**

## Prerequisites

Before starting, install:
- **Node.js** v18+ ([Download](https://nodejs.org))
- **PostgreSQL** v12+ ([Download](https://www.postgresql.org/download))
- **Redis** v6+ ([Download](https://redis.io/download))
- **npm** (comes with Node.js)

### Verify installations
```bash
node --version        # Should be v18+
npm --version         # Should be v9+
psql --version        # Should be v12+
redis-cli ping        # Should return PONG
```

## Initial Setup

### 1. Backend Setup (Pure JavaScript + CommonJS)

#### Step 1.1: Install dependencies
```bash
cd notification_app_be
npm install
```

**Expected output**: `added XXX packages`

#### Step 1.2: Setup PostgreSQL database

**Windows (PowerShell):**
```powershell
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE notification_db;

# List databases to verify
\l

# Exit
\q
```

**macOS/Linux:**
```bash
createdb notification_db
```

#### Step 1.3: Configure environment

Edit `.env` file in `notification_app_be`:
```env
# Change database URL
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/notification_db"

# Set JWT secret
JWT_SECRET="your_super_secret_key_change_this"

# Redis connection
REDIS_URL=redis://localhost:6379

# Email settings
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

#### Step 1.4: Setup Prisma

```bash
# Generate Prisma client
npm run prisma:generate

# Create database migrations
npm run prisma:migrate
```

**Expected prompts**:
- Enter migration name: `init` (for first migration)
- Prisma migrates the schema

#### Step 1.5: Start backend

**Terminal 1** - Start main server:
```bash
npm run dev
```

**Expected output**:
```
Database connected successfully
Server running on http://localhost:3000
Environment: development
API Documentation: http://localhost:3000/api
```

**Terminal 2** - Start queue worker (when ready):
```bash
npm run queue:worker
```

### 2. Frontend Setup (React + JSX)

#### Step 2.1: Install dependencies
```bash
cd notification_app_fe
npm install
```

#### Step 2.2: Start development server
```bash
npm run dev
```

**Expected output**:
```
  VITE v5.0.8  ready in XXX ms

  ➜  Local:   http://localhost:5173/
```

### 3. Verify Setup

#### Test Backend
```bash
curl http://localhost:3000/health
```

**Expected response**:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2026-05-18T10:30:45.000Z"
}
```

#### Test Frontend
Open http://localhost:5173 in browser

## JavaScript vs TypeScript

### ✅ What Changed

| Aspect | Before | After |
|--------|--------|-------|
| Backend | TypeScript (.ts) | JavaScript (.js) |
| Backend Import | `import ... from` | `require(...)` |
| Backend Export | `export ...` | `module.exports` |
| Frontend | React + TSX | React + JSX |
| Config | tsconfig.json | Removed |
| Build | tsc + dev server | Direct execution |

### ✅ Backend: CommonJS Format

```javascript
// ✅ CORRECT (Backend .js files)
const express = require('express');
const { prisma } = require('./app');
const logger = require('./utils/logger');

const app = express();

// ... code ...

module.exports = { app, prisma };

// ❌ WRONG (don't use in backend)
import express from 'express';
export { app, prisma };
```

### ✅ Frontend: ES Modules + JSX

```javascript
// ✅ CORRECT (Frontend .jsx files)
import React from 'react';
import { useQuery } from '@tanstack/react-query';

export function NotificationList() {
  const { data } = useQuery({
    queryKey: ['notifications'],
    queryFn: async () => {
      // API call
    },
  });

  return <div>{/* JSX */}</div>;
}
```

## Project Structure Summary

### Backend Files (JavaScript/CommonJS)
```
notification_app_be/
├── src/
│   ├── app.js              # require/module.exports
│   ├── server.js           # CommonJS entry point
│   ├── controllers/        # .js files with CommonJS
│   ├── services/           # .js files with CommonJS
│   ├── middleware/auth.js  # CommonJS
│   ├── utils/logger.js     # CommonJS
│   └── config/redis.js     # CommonJS
└── package.json
```

### Frontend Files (React/JSX)
```
notification_app_fe/
├── src/
│   ├── App.jsx             # React JSX
│   ├── main.jsx            # Entry point with JSX
│   ├── components/         # .jsx files
│   ├── pages/              # .jsx files
│   ├── api/client.js       # ES modules
│   └── utils/helpers.js    # ES modules
└── package.json
```

## Environment Setup Summary

### Backend .env
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/notification_db
PORT=3000
NODE_ENV=development
JWT_SECRET=your_secret_key_here
REDIS_URL=redis://localhost:6379
LOG_LEVEL=debug
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
```

### Frontend .env
```env
VITE_API_URL=http://localhost:3000/api
VITE_LOG_LEVEL=debug
```

## Running Commands

### Backend Development

```bash
cd notification_app_be

# Install dependencies
npm install

# Start server (with auto-reload)
npm run dev

# Start production
npm start

# Prisma commands
npm run prisma:migrate
npm run prisma:studio
npm run prisma:generate

# Queue worker
npm run queue:worker
```

### Frontend Development

```bash
cd notification_app_fe

# Install dependencies
npm install

# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Database Verification

### Connect to database

```bash
psql -U postgres -d notification_db

# List tables
\dt

# View students table
SELECT * FROM students LIMIT 5;

# View notifications table
SELECT * FROM notifications LIMIT 5;

# Exit
\q
```

## Redis Verification

```bash
redis-cli

# Check connection
PING
# Response: PONG

# List BullMQ queues
KEYS *

# Exit
EXIT
```

## Git Setup

### Initialize repository

```bash
cd 72309393J

# Initialize git
git init

# Add all files
git add .

# Initial commit
git commit -m "init: pure javascript notification system"

# Create main branch
git branch -M main
```

### Recommended Commit Strategy

```bash
git commit -m "init: pure javascript backend setup"
git commit -m "feat: react frontend with material-ui"
git commit -m "feat: add logging middleware"
git commit -m "feat: implement notification apis"
# ... and so on
```

## Common Setup Issues

### Issue 1: PostgreSQL Connection Refused
```bash
# Check if PostgreSQL is running
# Windows:
Get-Service postgresql*

# macOS:
brew services list

# Linux:
systemctl status postgresql
```

### Issue 2: Port Already in Use
```bash
# Kill process using port 3000 (Windows PowerShell)
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
```

### Issue 3: Redis Connection Error
```bash
# Check Redis is running
redis-cli ping

# If not, start Redis:
# Windows: redis-server.exe
# macOS: brew services start redis
# Linux: sudo systemctl start redis-server
```

### Issue 4: require() Not Working
```
Error: Cannot find module './app'
Solution:
- Check file path is correct
- For CommonJS, use: require('./app')
- Include .js extension if needed: require('./app.js')
```

### Issue 5: JSX Syntax Error

```
Error: Unexpected JSX token
Solution:
- JSX must be in .jsx files only
- Not in .js files
- Check file extension is .jsx
```

## Verification Checklist

After setup, verify:
- [ ] Backend server running on http://localhost:3000
- [ ] Frontend app running on http://localhost:5173
- [ ] Database connected (test with Prisma Studio)
- [ ] Redis connected (redis-cli ping returns PONG)
- [ ] Health check endpoint works: `curl http://localhost:3000/health`
- [ ] No TypeScript compilation errors
- [ ] No CommonJS syntax errors in backend
- [ ] No JSX syntax errors in frontend

## Next Steps

After successful setup:

1. **Read Documentation**:
   - [JAVASCRIPT_MIGRATION.md](./JAVASCRIPT_MIGRATION.md) - How to write JavaScript
   - [BEST_PRACTICES.md](./BEST_PRACTICES.md) - Code guidelines
   - [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) - Quick commands

2. **Create First Feature**:
   - Start with Phase 2 (Logging Middleware)
   - Follow CommonJS format for backend
   - Use JSX for frontend components

3. **Test Everything**:
   - Test API endpoints with curl
   - Test frontend components in browser
   - Check logs for errors

## Performance Baseline

After setup, verify performance:

### API Response Time
```bash
time curl http://localhost:3000/health
# Should be < 100ms
```

### Database Query
```bash
npm run prisma:studio
# Run query: SELECT * FROM notifications LIMIT 20
# Should be < 50ms
```

## Help & Resources

- [Express.js Docs](https://expressjs.com)
- [Prisma ORM Docs](https://www.prisma.io/docs)
- [React Docs](https://react.dev)
- [Material UI Docs](https://mui.com/material-ui)
- [BullMQ Docs](https://docs.bullmq.io)
- [Vite Docs](https://vitejs.dev)

## Support

If setup fails:
1. Check all prerequisites are installed
2. Verify database is running
3. Check environment variables
4. Review logs for specific errors
5. Delete node_modules and reinstall: `rm -rf node_modules && npm install`
6. Check port conflicts (3000, 5173, 6379, 5432)

---

✅ **Setup complete when all three services are running:**
- Backend on http://localhost:3000 (CommonJS/Node.js)
- Frontend on http://localhost:5173 (React/JSX)
- Database connected
- Redis connected

**Pure JavaScript. No compilation. Ready to code!** 🚀

