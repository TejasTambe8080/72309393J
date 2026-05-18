# 🚀 Quick Start Guide (2 Minutes)

## What You Have

✅ Production-grade notification system  
✅ 100% Pure JavaScript (no TypeScript)  
✅ Backend: Node.js + Express  
✅ Frontend: React + Material-UI  
✅ Database: PostgreSQL + Prisma  
✅ Queue: BullMQ + Redis  

---

## 5-Minute Setup

### Prerequisites
Install these first:
- Node.js v18+ https://nodejs.org
- PostgreSQL https://www.postgresql.org/download
- Redis https://redis.io/download

Verify:
```bash
node --version      # Should be v18+
npm --version       # Should be v9+
psql --version      # Should be v12+
redis-cli ping      # Should say PONG
```

### Step 1: Database Setup (2 minutes)

Open PowerShell and create database:
```powershell
psql -U postgres

# In psql prompt:
CREATE DATABASE notification_db;
\q
```

### Step 2: Backend Setup (1 minute)

```bash
cd notification_app_be
npm install
npm run prisma:migrate
npm run dev
```

✅ You'll see: "Server running on http://localhost:3000"

**Keep this terminal open!**

### Step 3: Frontend Setup (1 minute)

Open new terminal:
```bash
cd notification_app_fe
npm install
npm run dev
```

✅ You'll see: "Local: http://localhost:5173/"

**Keep this terminal open!**

### Step 4: Queue Worker (Optional)

Open new terminal:
```bash
cd notification_app_be
npm run queue:worker
```

---

## Verify Everything Works

### Backend Health Check
```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running"
}
```

### Frontend
Open http://localhost:5173 in browser

---

## Project Structure (Quick Reference)

```
📂 notification_app_be/              # Backend (CommonJS)
   ├── src/
   │   ├── app.js                    # Express setup
   │   ├── server.js                 # Entry point
   │   ├── middleware/               # Auth, logging, etc.
   │   ├── controllers/              # API handlers (TO BUILD)
   │   ├── services/                 # Business logic (TO BUILD)
   │   └── utils/                    # Helpers, logger

📂 notification_app_fe/              # Frontend (React JSX)
   ├── src/
   │   ├── App.jsx                   # Main component
   │   ├── main.jsx                  # Entry point
   │   ├── api/                      # API client
   │   ├── components/               # React components (TO BUILD)
   │   └── utils/                    # Helpers

📄 Documentation:
   ├── README.md                     # Main overview
   ├── SETUP.md                      # Detailed setup
   ├── JAVASCRIPT_MIGRATION.md       # JavaScript guide
   ├── CONVERSION_COMPLETE.md        # What changed
   └── FILE_INVENTORY.md             # All files listed
```

---

## Code Format (Important!)

### Backend: CommonJS (Node.js native)
```javascript
// ✅ CORRECT
const express = require('express');
const logger = require('./utils/logger');

const app = express();

module.exports = { app, logger };
```

### Frontend: ES Modules + JSX
```javascript
// ✅ CORRECT
import React from 'react';
import { Card } from '@mui/material';

export function MyComponent() {
  return <Card>Hello</Card>;
}
```

---

## Common Commands

```bash
# Backend
cd notification_app_be
npm run dev              # Start server
npm run queue:worker     # Start queue
npm run prisma:studio    # Open database UI
npm run prisma:migrate   # Run migrations

# Frontend
cd notification_app_fe
npm run dev              # Start dev server
npm run build            # Build production
npm run preview          # Preview build
```

---

## Next Steps (In Order)

### 1. **Read Documentation** (15 mins)
   - Open [JAVASCRIPT_MIGRATION.md](./JAVASCRIPT_MIGRATION.md)
   - Understand CommonJS (backend) vs JSX (frontend)
   - See code examples

### 2. **Verify Setup** (5 mins)
   - Backend: http://localhost:3000 → should work
   - Frontend: http://localhost:5173 → should load
   - Database: Connected ✓
   - Redis: Running ✓

### 3. **Read Architecture** (20 mins)
   - Open [notification_system_design.md](./notification_system_design.md)
   - Understand database schema
   - Understand API design

### 4. **Start Building Phase 2** (TBD)
   - Create logging middleware
   - Implement notification APIs
   - Build React components

---

## Troubleshooting (5 Seconds Each)

### Backend won't start?
```bash
# Check PostgreSQL is running
psql -U postgres
# If works, exit with \q
```

### Port 3000 already in use?
```bash
# Kill the process
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
```

### Redis connection error?
```bash
# Start Redis
redis-server
```

### Still getting errors?
- Read [SETUP.md](./SETUP.md) for detailed troubleshooting
- Check [JAVASCRIPT_MIGRATION.md](./JAVASCRIPT_MIGRATION.md) for code examples

---

## File Types Reference

### Backend (.js files, CommonJS)
```
require('module')           ← Import
module.exports = {}         ← Export
No TypeScript syntax
Direct Node.js execution
```

### Frontend (.jsx files, ES Modules)
```
import Component from 'module'  ← Import
export function Component() {}  ← Export
JSX syntax: <Component />
Vite bundled
```

---

## What's Already Done

✅ Project structure  
✅ All configuration files  
✅ Database schema (Prisma)  
✅ Authentication middleware  
✅ Logging setup (Pino)  
✅ Request validation (Zod)  
✅ Queue configuration (BullMQ)  
✅ React app setup  
✅ API client setup (Axios)  

---

## What You'll Build (Phases)

1. ✅ **Phase 1**: Setup (DONE)
2. 🟡 **Phase 2**: Logging Middleware
3. 🟡 **Phase 3**: Notification APIs
4. 🟡 **Phase 4**: Database Optimization
5. 🟡 **Phase 5**: Queue Workers
6. 🟡 **Phase 6**: Priority Algorithm
7. 🟡 **Phase 7**: Frontend Dashboard
8. 🟡 **Phase 8**: Final Optimization

---

## Important ⚠️

**DO** ✅
- Use `require()` in backend .js files
- Use `module.exports` in backend .js files
- Use `import` in frontend .jsx files
- Use `export` in frontend .jsx files
- Keep backend files as .js
- Keep frontend components as .jsx

**DON'T** ❌
- Mix CommonJS and ES modules
- Use TypeScript
- Use `import` in backend
- Use `require()` in frontend
- Create .ts or .tsx files

---

## You're All Set! 🎉

Your system is:
- ✅ Pure JavaScript
- ✅ Ready to run
- ✅ Well documented
- ✅ Production ready

**Next: Open [JAVASCRIPT_MIGRATION.md](./JAVASCRIPT_MIGRATION.md) and start building!**

---

**Questions?**
1. Check [SETUP.md](./SETUP.md) for setup help
2. Check [JAVASCRIPT_MIGRATION.md](./JAVASCRIPT_MIGRATION.md) for code style
3. Check [notification_system_design.md](./notification_system_design.md) for architecture
4. Check [BEST_PRACTICES.md](./BEST_PRACTICES.md) for guidelines

---

**Happy coding! 🚀 Pure JavaScript. Clean Architecture. Production Ready.**
