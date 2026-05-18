# Quick Reference Guide

## Development Commands

### Backend

```bash
# Install & Setup
cd notification_app_be
npm install
npm run prisma:generate
npm run prisma:migrate

# Development
npm run dev                 # Start server (http://localhost:3000)
npm run queue:worker        # Start queue worker
npm run build               # Build TypeScript
npm run start               # Start production server

# Database
npm run prisma:studio      # Open database UI
npm run prisma:migrate     # Create migration

# Utilities
npm run lint               # Run ESLint
npm run type-check         # Check TypeScript
```

### Frontend

```bash
# Install & Setup
cd notification_app_fe
npm install

# Development
npm run dev                # Start dev server (http://localhost:5173)
npm run build              # Build for production
npm run preview            # Preview production build
npm run lint               # Run ESLint
```

## Common URLs

| Service | URL | Purpose |
|---------|-----|---------|
| Backend | `http://localhost:3000` | API server |
| Frontend | `http://localhost:5173` | Web app |
| Database UI | `http://localhost:5555` | Prisma Studio |
| Health Check | `http://localhost:3000/health` | Server status |
| API Docs | `http://localhost:3000/api` | API overview |

## API Quick Test

### Health Check
```bash
curl http://localhost:3000/health
```

### Get Notifications
```bash
curl -X GET "http://localhost:3000/api/notifications?page=1&limit=20" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Register Student
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "rollNo": "22CS001",
    "email": "student@example.com",
    "password": "SecurePass123",
    "name": "John Doe"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@example.com",
    "password": "SecurePass123"
  }'
```

### Mark as Read
```bash
curl -X POST http://localhost:3000/api/notifications/1/read \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Database Commands

### Connect to Database
```bash
# Windows/macOS/Linux
psql -U postgres -d notification_db

# Common commands
\dt                        # List tables
\d notifications           # Describe table
SELECT * FROM notifications LIMIT 5;  # View data
\q                         # Exit
```

### Reset Database
```bash
npx prisma migrate reset  # ⚠️ Deletes all data
npx prisma db push        # Apply schema without migration
```

## Redis Commands

```bash
# Connect to Redis
redis-cli

# Common commands
PING                       # Test connection (returns PONG)
KEYS *                     # List all keys
GET notifications:student:42:page:1
FLUSHALL                   # Clear all (⚠️ dangerous)
INFO memory                # Memory usage
MONITOR                    # Monitor all commands
EXIT                       # Exit
```

## Environment Variables

### Backend (.env)
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/notification_db
PORT=3000
NODE_ENV=development
JWT_SECRET=your_secret_here
REDIS_URL=redis://localhost:6379
LOG_LEVEL=debug
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3000/api
VITE_LOG_LEVEL=debug
```

## Project Structure Quick Links

```
Backend
├── src/config/         → Database & Redis setup
├── src/controllers/    → Request handlers
├── src/services/       → Business logic ← Main logic here
├── src/repositories/   → Database access
├── src/middleware/     → Auth, logging
├── src/validators/     → Input validation (Zod)
├── src/queue/          → Job workers
└── prisma/             → Database schema

Frontend
├── src/api/            → API client & hooks
├── src/components/     → UI components
├── src/pages/          → Full pages
├── src/hooks/          → Custom hooks
├── src/utils/          → Helper functions
└── src/types/          → TypeScript types
```

## File Management

### Create New Feature (Backend)

1. Create controller: `src/controllers/featureController.ts`
2. Create service: `src/services/featureService.ts`
3. Create repository: `src/repositories/featureRepository.ts`
4. Create route: `src/routes/feature.ts`
5. Add to `app.ts`

### Create New Component (Frontend)

1. Create component: `src/components/Feature.tsx`
2. Create hook (if needed): `src/hooks/useFeature.ts`
3. Import and use in page

## Git Quick Reference

```bash
# Check status
git status

# Add changes
git add .
git add src/app.ts           # Add specific file

# Commit
git commit -m "feat: add notifications API"

# View log
git log --oneline

# Create branch
git checkout -b feature/my-feature

# Switch branch
git checkout main

# Merge branch
git merge feature/my-feature

# Push
git push origin feature/my-feature
```

## Debugging Tips

### Backend Debugging
```bash
# View logs in development
npm run dev 2>&1 | tee app.log

# Filter specific logs
npm run dev | grep "\[ERROR\]"
npm run dev | grep "SELECT"

# Open database UI
npm run prisma:studio
```

### Frontend Debugging
```bash
# React DevTools
# Chrome: Install React Developer Tools extension
# Then use Components tab in DevTools

# Check API calls
# Open DevTools → Network tab
# Watch requests/responses
```

### Redis Debugging
```bash
# Monitor Redis
redis-cli
MONITOR

# Check queue jobs
LRANGE bull:notifications:wait 0 -1
LRANGE bull:notifications:active 0 -1
```

## Common Issues & Solutions

### Backend won't start
```bash
# Check database
psql -U postgres -d notification_db

# Check Redis
redis-cli ping

# Check ports
# Kill process on 3000
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
```

### Prisma errors
```bash
# Regenerate client
npx prisma generate

# Reset everything
npx prisma migrate reset
```

### Dependencies issue
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

## Performance Monitoring

### Check API Response Time
```bash
time curl http://localhost:3000/health
# Should be < 100ms
```

### Check Query Performance
Open `http://localhost:5555` (Prisma Studio)
- Run query
- Check execution time

### Monitor Database
```bash
psql -U postgres -d notification_db
SELECT query, calls, mean_time FROM pg_stat_statements 
ORDER BY mean_time DESC LIMIT 5;
```

## Useful VSCode Extensions

- ESLint
- Prettier - Code formatter
- REST Client (for API testing)
- Thunder Client or REST Client
- Prisma
- PostCSS Language Support

## Checklist Before Commit

- [ ] Code compiles (no TS errors)
- [ ] Tests pass
- [ ] No console.log (use logger)
- [ ] Error handling added
- [ ] Types are correct
- [ ] No secrets in code
- [ ] Tested manually
- [ ] Logging added
- [ ] Commit message is clear

## Quick Postman Setup

1. Create collection "Notification API"
2. Set variables:
   ```
   {{baseUrl}} = http://localhost:3000
   {{token}} = (paste token after login)
   ```
3. Create requests:
   - POST /api/auth/login → saves token
   - GET /api/notifications (use {{token}})
   - POST /api/notifications/:id/read

## Deployment Checklist

- [ ] Environment variables set
- [ ] Database migrated
- [ ] Build passes (npm run build)
- [ ] Tests pass
- [ ] No console.log in code
- [ ] Security audit done
- [ ] SSL certificate setup
- [ ] Monitoring configured
- [ ] Backup strategy
- [ ] Logging configured

---

**Need help?**
- Setup issues → [SETUP.md](./SETUP.md)
- Code style → [BEST_PRACTICES.md](./BEST_PRACTICES.md)
- Architecture → [notification_system_design.md](./notification_system_design.md)
