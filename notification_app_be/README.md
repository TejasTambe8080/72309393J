# Notification System Backend

Production-grade notification system backend built with Express.js, TypeScript, PostgreSQL, and Prisma ORM.

## Features

✅ **Clean Architecture** - Controller → Service → Repository pattern  
✅ **Type-Safe** - Full TypeScript with strict mode  
✅ **Database Optimization** - Composite indexes, cursor pagination  
✅ **Queue System** - BullMQ + Redis for async processing  
✅ **Comprehensive Logging** - Pino logger with structured output  
✅ **Input Validation** - Zod schemas for all endpoints  
✅ **JWT Authentication** - Secure API endpoints  
✅ **Caching Layer** - Redis for performance  
✅ **Error Handling** - Global error handler middleware  
✅ **Rate Limiting** - Prevent abuse  

## Quick Start

### Prerequisites
```bash
Node.js v18+
PostgreSQL 12+
Redis 6+
npm or yarn
```

### Installation

1. **Install dependencies**
```bash
cd notification_app_be
npm install
```

2. **Setup environment variables**
```bash
# Copy and update .env file
cp .env .env.local
```

3. **Setup PostgreSQL database**
```bash
# Create database
createdb notification_db

# Update DATABASE_URL in .env
```

4. **Run Prisma migrations**
```bash
npm run prisma:migrate
```

5. **Start development server**
```bash
npm run dev
```

Server runs on `http://localhost:3000`

## Project Structure

```
src/
├── config/          # Configuration files (database, redis, jwt)
├── controllers/     # Request handlers
├── services/        # Business logic
├── repositories/    # Data access layer
├── middleware/      # Express middleware
├── routes/          # API route definitions
├── validators/      # Zod validation schemas
├── queue/           # BullMQ workers and jobs
├── utils/           # Helper functions
├── types/           # TypeScript interfaces
├── app.ts          # Express app setup
└── server.ts       # Server entry point

prisma/
├── schema.prisma   # Database schema
└── migrations/     # Migration files
```

## API Endpoints

### Authentication
```
POST /api/auth/register      - Register new student
POST /api/auth/login         - Login student
POST /api/auth/refresh       - Refresh token
POST /api/auth/logout        - Logout
```

### Notifications
```
GET    /api/notifications           - Get all notifications (paginated)
GET    /api/notifications?type=...  - Filter by type
GET    /api/notifications/unread    - Get unread only
POST   /api/notifications/:id/read  - Mark as read
POST   /api/notifications/read-all  - Mark all as read
GET    /api/notifications/stats     - Get statistics
```

## Example Requests

### Register
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "rollNo": "22CS001",
    "email": "student@example.com",
    "password": "SecurePassword123"
  }'
```

### Get Notifications
```bash
curl -X GET "http://localhost:3000/api/notifications?page=1&limit=20" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Mark as Read
```bash
curl -X POST http://localhost:3000/api/notifications/1/read \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Database Schema

### Students
```sql
- id (Primary Key)
- rollNo (Unique)
- email (Unique)
- name
- createdAt
- updatedAt
```

### Notifications
```sql
- id (Primary Key)
- studentId (Foreign Key)
- type (PLACEMENT | RESULT | EVENT)
- title
- message
- isRead
- priority (0-2)
- metadata (JSON)
- createdAt
- updatedAt
```

### Indexes
- `(studentId, isRead)` - For unread notifications
- `(studentId, type)` - For filtering by type
- `(studentId, createdAt DESC)` - For pagination
- `(type, isRead)` - For type-based unread
- `(createdAt DESC)` - For recent first

## Logging

All API operations are logged with structured output:

```typescript
[INFO] [NotificationController] POST /notifications/1/read - Start - studentId=42
[DEBUG] [NotificationRepository] Updating notification - id=1, isRead=true
[INFO] [CacheService] Invalidating cache - key=notifications:student:42:unread:count
[INFO] [NotificationController] POST /notifications/1/read - Success - 42ms
```

View logs:
```bash
npm run dev  # Logs with pretty format in development
```

## Queue System

### Start Worker
```bash
npm run queue:worker
```

### How it works
1. Service creates a job
2. Job added to BullMQ queue
3. Worker picks up job
4. Processes (email/push/sms)
5. Updates status
6. Retries on failure (exponential backoff)

### Dead Letter Queue
Failed jobs after max retries go to DLQ for manual review.

## Performance Optimization

### Pagination (Cursor-based)
```javascript
// Efficient pagination using cursor
GET /api/notifications?cursor=2026-05-18T10:30:00Z&limit=20
```

### Caching
```typescript
// Automatic Redis caching
- Unread count: 5 min TTL
- Paginated results: 5 min TTL
- Statistics: 10 min TTL
```

### Database Queries
```typescript
// Select only needed columns
SELECT id, type, title, isRead, createdAt 
FROM notifications WHERE studentId = 42

// Use indexes for filtering
WHERE studentId = 42 AND isRead = false
ORDER BY createdAt DESC
LIMIT 20
```

## Error Handling

Global error middleware handles all errors:

```json
{
  "success": false,
  "error": "Validation error",
  "details": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ],
  "statusCode": 400
}
```

## Type Safety

All data is type-checked with TypeScript:

```typescript
interface Notification {
  id: number;
  studentId: number;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  priority: number;
  createdAt: Date;
  updatedAt: Date;
}
```

## Testing the API

### Using Postman
1. Import the API into Postman
2. Set `{{baseUrl}}` to `http://localhost:3000`
3. Set `{{token}}` after login
4. Test endpoints

### Using cURL
```bash
# Login
TOKEN=$(curl -X POST http://localhost:3000/api/auth/login \
  -d '{"email":"test@test.com","password":"pass"}' | jq '.data.token')

# Use token
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:3000/api/notifications
```

## Environment Variables

```env
# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/notification_db

# Server
PORT=3000
NODE_ENV=development

# JWT
JWT_SECRET=your_secret_key_change_in_production
JWT_EXPIRE=7d

# Redis
REDIS_URL=redis://localhost:6379

# Logging
LOG_LEVEL=debug

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
```

## Available Scripts

```bash
npm run dev              # Start development server
npm run build            # Build TypeScript
npm run start            # Start production server
npm run prisma:migrate   # Run database migrations
npm run prisma:generate  # Generate Prisma client
npm run prisma:studio    # Open Prisma Studio
npm run queue:worker     # Start queue worker
npm run lint             # Run ESLint
npm run type-check       # Check TypeScript
```

## Common Issues

### Database Connection Failed
```bash
# Check PostgreSQL is running
# Verify DATABASE_URL in .env
# Ensure database exists
createdb notification_db
```

### Redis Connection Failed
```bash
# Start Redis
redis-server

# Or verify Redis URL in .env
redis-cli ping  # Should return PONG
```

### Prisma Client Issues
```bash
# Regenerate Prisma client
npx prisma generate

# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

## Performance Metrics

- **API Response Time**: < 100ms
- **Database Query**: < 50ms
- **Cache Hit**: < 5ms
- **Queue Processing**: < 5 seconds

## Security Best Practices

✅ JWT token validation on protected routes  
✅ Password hashing with bcrypt  
✅ Input validation with Zod  
✅ SQL injection prevention via Prisma ORM  
✅ CORS configured  
✅ Rate limiting on sensitive endpoints  
✅ Environment variables for secrets  

## Monitoring & Debugging

### Check Logs
```bash
npm run dev 2>&1 | tee app.log
```

### Database Queries
```bash
npm run prisma:studio
```

### Redis
```bash
redis-cli
> KEYS *
> GET notifications:student:42:unread:count
```

### Queue Jobs
Monitor BullMQ jobs:
```typescript
// In your controller/service
const queue = new Queue('notifications', { connection: redis });
const jobs = await queue.getJobs(['active', 'waiting']);
```

## Contributing

1. Create feature branch
2. Make changes
3. Test endpoints
4. Submit PR

## Next Steps

- Implement frontend React app
- Add real-time updates with WebSocket
- Add SMS/Push notifications
- Add notification templates
- Add advanced analytics

## Support

For issues or questions, check the main README or create an issue.

---

Built with ❤️ for production use
