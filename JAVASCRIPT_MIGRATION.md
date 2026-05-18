# JavaScript Migration Guide

## ✅ Complete Migration to Pure JavaScript

This project has been converted from TypeScript to **pure JavaScript** as per requirements.

## Changes Made

### Backend (Node.js + Express)

#### File Extensions
- `src/app.ts` → Logic updated to CommonJS (`require`/`module.exports`)
- `src/server.ts` → Logic updated to CommonJS
- `src/utils/logger.ts` → Converted to CommonJS
- `src/middleware/auth.ts` → Converted to CommonJS
- `src/validators/schemas.ts` → Converted to CommonJS
- `src/config/redis.ts` → Converted to CommonJS
- `src/queue/config.ts` → Converted to CommonJS
- `src/types/index.ts` → Converted to JSDoc comments

#### Package.json Updates
- Removed: `typescript`, `@types/node`, `@types/express`, `ts-node-dev`
- Updated scripts:
  - `npm run dev` → Uses `node --watch` instead of `ts-node-dev`
  - `npm run start` → Runs directly with Node.js

#### Configuration Changes
- Removed: `tsconfig.json` (not needed for JavaScript)
- Format: CommonJS (`require`/`module.exports`)

### Frontend (React + Vite)

#### File Extensions
- `src/main.tsx` → Updated to work with JSX
- `src/App.tsx` → Updated to work with JSX
- `src/api/*.ts` → Converted to pure JavaScript
- `src/utils/helpers.ts` → Converted to pure JavaScript
- `src/utils/logger.ts` → Converted to pure JavaScript
- `src/types/index.ts` → Converted to JSDoc format

#### Package.json Updates
- Removed: `typescript`, `@types/react`, `@types/react-dom`
- Updated build process: Removed TypeScript compilation

#### Vite Configuration
- `vite.config.ts` → Uses ES modules (compatible with JSX)
- Removed: TypeScript compilation steps

## File Naming Convention

### Backend Files
```
✅ CORRECT: src/app.js (CommonJS)
❌ WRONG: src/app.ts (TypeScript)

✅ CORRECT: require('./utils/logger') 
❌ WRONG: import logger from './utils/logger'

✅ CORRECT: module.exports = { app, prisma }
❌ WRONG: export { app, prisma }
```

### Frontend Files
```
✅ CORRECT: src/components/NotificationCard.jsx
❌ WRONG: src/components/NotificationCard.tsx

✅ CORRECT: import { useState } from 'react'
❌ WRONG: import React, { useState } from 'react'

✅ CORRECT: function App() { }
❌ WRONG: const App: React.FC = () => { }
```

## Running the Project

### Backend (Pure JavaScript)
```bash
cd notification_app_be

# Install dependencies (no TypeScript tools)
npm install

# Development (uses Node.js watch mode)
npm run dev

# Production
npm start

# Queue worker
npm run queue:worker

# Prisma commands (still work the same)
npm run prisma:migrate
npm run prisma:studio
```

### Frontend (React + JSX)
```bash
cd notification_app_fe

# Install dependencies
npm install

# Development
npm run dev

# Build
npm run build

# Preview
npm run preview
```

## Code Examples

### Backend - CommonJS Format

```javascript
// ✅ CORRECT
const express = require('express');
const { PrismaClient } = require('@prisma/client');
const logger = require('./utils/logger');

const app = express();
const prisma = new PrismaClient();

module.exports = { app, prisma };

// ❌ WRONG
import express from 'express';
import { PrismaClient } from '@prisma/client';
import logger from './utils/logger';
export { app, prisma };
```

### Frontend - JSX Format

```javascript
// ✅ CORRECT
import React from 'react'
import { useQuery } from '@tanstack/react-query'
import apiClient from '../api/client'

export function NotificationList() {
  const { data, isLoading } = useQuery({
    queryKey: ['notifications'],
    queryFn: () => apiClient.get('/notifications')
  })
  
  return <div>{/* JSX */}</div>
}

// ❌ WRONG
import React from 'react'
import { useQuery }: useQuery from '@tanstack/react-query'

interface Props {}
const NotificationList: React.FC<Props> = () => {
  // TypeScript syntax
}
```

### API Client (Frontend)

```javascript
// ✅ CORRECT
import axios from 'axios'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default apiClient
```

### Logger (Backend)

```javascript
// ✅ CORRECT
const pino = require('pino');

const logger = pino({
  level: process.env.LOG_LEVEL || 'debug',
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true,
    },
  },
});

module.exports = logger;
```

### Validators (Backend)

```javascript
// ✅ CORRECT
const { z } = require('zod');

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

module.exports = { loginSchema };
```

## Creating New Files

### Backend Controller
```javascript
// src/controllers/notificationController.js
const logger = require('../utils/logger');
const { notificationService } = require('../services/notificationService');

const getNotifications = async (req, res, next) => {
  try {
    const notifications = await notificationService.getNotifications(req.query);
    res.json({ success: true, data: notifications });
  } catch (error) {
    logger.error(error, 'Failed to get notifications');
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = { getNotifications };
```

### Backend Service
```javascript
// src/services/notificationService.js
const { notificationRepository } = require('../repositories/notificationRepository');

const getNotifications = async (filters) => {
  return await notificationRepository.findWithFilters(filters);
};

module.exports = { getNotifications };
```

### Backend Repository
```javascript
// src/repositories/notificationRepository.js
const { prisma } = require('../app');

const findWithFilters = async (filters) => {
  return await prisma.notification.findMany({
    where: buildWhereClause(filters),
    include: { student: true },
  });
};

const buildWhereClause = (filters) => {
  const where = {};
  if (filters.type) where.type = filters.type;
  if (filters.isRead !== undefined) where.isRead = filters.isRead;
  return where;
};

module.exports = { findWithFilters, buildWhereClause };
```

### Frontend Component
```jsx
// src/components/NotificationCard.jsx
import React from 'react';
import { Card, CardContent, Chip, Typography, Box } from '@mui/material';

export function NotificationCard({ notification, onRead }) {
  const getTypeColor = (type) => {
    switch(type) {
      case 'PLACEMENT': return 'success';
      case 'RESULT': return 'warning';
      case 'EVENT': return 'info';
      default: return 'default';
    }
  };

  return (
    <Card onClick={() => onRead(notification.id)}>
      <CardContent>
        <Chip 
          label={notification.type} 
          color={getTypeColor(notification.type)} 
        />
        <Typography variant="h6">{notification.title}</Typography>
        <Typography color="textSecondary">{notification.message}</Typography>
      </CardContent>
    </Card>
  );
}
```

### Frontend Hook
```javascript
// src/hooks/useNotifications.js
import { useQuery } from '@tanstack/react-query';
import apiClient from '../api/client';

export function useNotifications(params = {}) {
  return useQuery({
    queryKey: ['notifications', params],
    queryFn: async () => {
      const response = await apiClient.get('/notifications', { params });
      return response.data.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
```

## Backend Imports/Exports Cheatsheet

```javascript
// ✅ CommonJS Imports
const express = require('express');
const { someFunction } = require('./utils/helper');
const logger = require('./utils/logger');

// ✅ CommonJS Exports
module.exports = function myFunction() { };
module.exports = { app, prisma };
module.exports.getNotifications = async () => { };

// ❌ ES Module Imports (DON'T USE)
import express from 'express';
import { someFunction } from './utils/helper';

// ❌ ES Module Exports (DON'T USE)
export default function myFunction() { };
export { app, prisma };
```

## Frontend Imports/Exports Cheatsheet

```javascript
// ✅ ES Module Imports (use for Frontend)
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../api/client';

// ✅ ES Module Exports (use for Frontend)
export function MyComponent() { }
export default MyComponent;
export const useMyHook = () => { };

// ❌ CommonJS (DON'T USE in Frontend)
const React = require('react');
module.exports = { MyComponent };
```

## Environment Setup

### Backend .env
```env
DATABASE_URL=postgresql://user:pass@localhost:5432/notification_db
PORT=3000
NODE_ENV=development
JWT_SECRET=your_secret_key
REDIS_URL=redis://localhost:6379
LOG_LEVEL=debug
```

### Frontend .env
```env
VITE_API_URL=http://localhost:3000/api
VITE_LOG_LEVEL=debug
```

## Troubleshooting

### Backend Won't Start
```bash
# Check for CommonJS syntax errors
node src/server.js

# Check for require() paths
# Make sure all requires use correct paths
```

### Frontend Build Fails
```bash
# Check .jsx file syntax
npm run build

# JSX can only be used in .jsx files
# Not in .js files
```

### Import/Export Errors
```
❌ Error: Cannot use import statement outside a module
   → You're using ES imports in backend
   → Use const X = require('X') instead

❌ Error: Cannot find module
   → Check file paths in require()
   → Use: require('./utils/logger') not './utils/logger.ts'

❌ Error: module is not defined
   → You're using CommonJS in frontend
   → Use: import/export instead
```

## Performance Notes

### JavaScript Benefits
- ✅ Faster startup (no compilation)
- ✅ Smaller node_modules (no TypeScript packages)
- ✅ Direct Node.js execution
- ✅ Simpler debugging

### Compatibility
- ✅ All packages still work
- ✅ Prisma works with JavaScript
- ✅ Zod works with JavaScript
- ✅ React works with JSX

## Checklist for New Code

Before committing:
- [ ] Backend files use `require()`/`module.exports`
- [ ] Frontend files use `import`/`export`
- [ ] No `.ts` files (except for Prisma types)
- [ ] No TypeScript syntax in `.js` files
- [ ] No ES6 import in backend (Node.js)
- [ ] No CommonJS require in frontend JSX
- [ ] JSX files have `.jsx` extension
- [ ] Backend files have `.js` extension

## Next Steps

1. Install dependencies fresh:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. Start development:
   ```bash
   npm run dev  # from notification_app_be
   npm run dev  # from notification_app_fe
   ```

3. Create features using JavaScript:
   - Backend: CommonJS format
   - Frontend: JSX + ES modules

---

✅ **Project is now pure JavaScript!**

No TypeScript compilation needed. Direct Node.js execution for backend, standard React JSX for frontend.
