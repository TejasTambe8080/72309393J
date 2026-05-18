# Development Best Practices

## Code Organization

### Backend Structure
```
src/
├── config/        # External service configs (DB, Redis, JWT)
├── controllers/   # Request handlers (thin layer)
├── services/      # Business logic (main logic here)
├── repositories/  # Data access layer (Prisma queries)
├── middleware/    # Express middleware (auth, logging, etc)
├── routes/        # API route definitions
├── validators/    # Input validation schemas (Zod)
├── queue/         # BullMQ workers and jobs
├── utils/         # Helper functions
├── types/         # TypeScript interfaces
├── app.ts        # Express setup
└── server.ts     # Server entry point
```

### Frontend Structure
```
src/
├── api/          # API client and hooks
├── components/   # Reusable UI components
├── pages/        # Full page components
├── hooks/        # Custom React hooks
├── context/      # React context for state
├── utils/        # Helper functions
├── styles/       # Global styles
├── types/        # TypeScript interfaces
├── App.tsx      # Main app
└── main.tsx     # Entry point
```

## Architecture Pattern

### Backend: Controller → Service → Repository

```typescript
// ❌ BAD: Logic in controller
app.get('/notifications', async (req, res) => {
  const notifications = await prisma.notification.findMany();
  const mapped = notifications.map(n => ({...}));
  res.json(mapped);
});

// ✅ GOOD: Separated concerns
// controllers/notificationController.ts
export const getNotifications = async (req: Request, res: Response) => {
  const notifications = await notificationService.getNotifications(req.query);
  res.json({ success: true, data: notifications });
};

// services/notificationService.ts
export const getNotifications = async (filters: any) => {
  return await notificationRepository.findWithFilters(filters);
};

// repositories/notificationRepository.ts
export const findWithFilters = async (filters: any) => {
  return prisma.notification.findMany({
    where: buildWhereClause(filters),
  });
};
```

### Frontend: Component → Hook → API Client

```typescript
// ❌ BAD: API call in component
function NotificationList() {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios.get('/api/notifications').then(res => setData(res.data));
  }, []);
  return <div>{data.map(...)}</div>;
}

// ✅ GOOD: Custom hook
function NotificationList() {
  const { notifications, isLoading } = useNotifications();
  return <div>{notifications.map(...)}</div>;
}

// hooks/useNotifications.ts
export function useNotifications() {
  return useQuery({
    queryKey: ['notifications'],
    queryFn: () => apiClient.get('/notifications').then(r => r.data.data),
  });
}
```

## Naming Conventions

### Backend
```typescript
// Controllers: verbNoun (get, post, put, delete)
getNotifications()
createNotification()
updateNotification()
deleteNotification()

// Services: businessLogic
notificationService.getUnreadNotifications()
notificationService.prioritizeNotifications()

// Repositories: dataAccess
notificationRepository.findById()
notificationRepository.findByStudentId()

// Types: PascalCase
interface Notification {}
type NotificationType = 'EVENT' | 'RESULT' | 'PLACEMENT';

// Utils: camelCase
const validateEmail = () => {}
const formatDate = () => {}
```

### Frontend
```typescript
// Components: PascalCase
function NotificationCard() {}
const NotificationList: React.FC = () => {}

// Hooks: useXxx
function useNotifications() {}
function useMarkAsRead() {}

// Utils: camelCase
const formatDate = () => {}
const getNotificationColor = () => {}

// Interfaces/Types: PascalCase
interface Notification {}
type NotificationFilter = {}
```

## Error Handling

### Backend

```typescript
// ✅ GOOD: Consistent error response
class ApiError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

// Usage
if (!notification) {
  throw new ApiError(404, 'Notification not found');
}

// Global error handler
app.use((err: Error, req: Request, res: Response) => {
  const statusCode = err instanceof ApiError ? err.statusCode : 500;
  const message = err.message || 'Internal server error';
  
  logger.error(message);
  res.status(statusCode).json({
    success: false,
    error: message,
  });
});
```

### Frontend

```typescript
// ✅ GOOD: User-friendly error messages
function NotificationList() {
  const { isError, error } = useNotifications();
  
  if (isError) {
    return (
      <Alert severity="error">
        Failed to load notifications
        <Button onClick={retry}>Try again</Button>
      </Alert>
    );
  }
  
  return <div>{/* render */}</div>;
}
```

## Logging Best Practices

### What to Log

✅ **DO LOG:**
- API requests and responses (with timing)
- Database queries (with parameters, avoid secrets)
- Errors and stack traces
- Authentication attempts
- Queue processing
- Cache hits/misses

❌ **DON'T LOG:**
- Passwords
- API keys
- Personal information
- Large payloads (truncate)
- Sensitive data

### Log Format

```typescript
// ✅ GOOD: Structured logging
logger.info({
  action: 'GET_NOTIFICATIONS',
  studentId: 42,
  duration: '45ms',
  count: 20,
  status: 'success',
}, 'Fetched notifications');

// ❌ BAD: Unstructured
logger.info('Got notifications for student 42');
```

## Database Best Practices

### Query Optimization

```typescript
// ❌ BAD: Select all, no index
const notifications = await prisma.notification.findMany();

// ✅ GOOD: Select needed fields, use index
const notifications = await prisma.notification.findMany({
  where: { studentId: 42, isRead: false },
  select: { id: true, title: true, createdAt: true },
  orderBy: { createdAt: 'desc' },
  take: 20,
});
```

### Pagination

```typescript
// ❌ BAD: Offset-based (slow for large datasets)
const page = 100;
const notifications = await prisma.notification.findMany({
  skip: (page - 1) * 20,
  take: 20,
});

// ✅ GOOD: Cursor-based (efficient)
const notifications = await prisma.notification.findMany({
  where: { studentId: 42, createdAt: { lt: cursor } },
  take: 20,
  orderBy: { createdAt: 'desc' },
});
```

### Indexes

```prisma
// ✅ GOOD: Composite index
model Notification {
  studentId Int
  isRead Boolean
  createdAt DateTime
  
  @@index([studentId, isRead]) // Efficient for "get unread"
}
```

## Testing Endpoints

### Using cURL

```bash
# GET request
curl -X GET http://localhost:3000/api/notifications \
  -H "Authorization: Bearer TOKEN"

# POST request
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password"}'

# With variables
STUDENT_ID=42
curl -X POST http://localhost:3000/api/notifications/$STUDENT_ID/read \
  -H "Authorization: Bearer $TOKEN"
```

### Using Postman

1. Create collection "Notification System"
2. Set variable `{{baseUrl}}` = `http://localhost:3000`
3. Set variable `{{token}}` after login
4. Use in headers: `Authorization: Bearer {{token}}`

## Git Best Practices

### Commit Messages

```
<type>: <subject>

<body>

<footer>
```

**Types:**
- `init`: Initial setup
- `feat`: New feature
- `fix`: Bug fix
- `refactor`: Code restructuring
- `docs`: Documentation
- `style`: Code formatting
- `test`: Test additions
- `chore`: Dependencies, config

**Examples:**
```
feat: implement notification pagination API

Added cursor-based pagination for better performance.
Includes indexes on studentId and createdAt.

Closes #42
```

### Branch Naming

```
feature/notification-filters
bugfix/pagination-error
docs/api-documentation
refactor/service-architecture
```

## Performance Optimization

### Frontend

```typescript
// Memoization
const NotificationCard = React.memo(function NotificationCard({ notification }) {
  return <Card>{/* ... */}</Card>;
});

// Lazy loading
const NotificationDetail = lazy(() => import('./pages/NotificationDetail'));

// Debouncing
const debouncedSearch = useMemo(
  () => debounce((query: string) => search(query), 500),
  []
);
```

### Backend

```typescript
// Redis caching
const cached = await redis.get(`notifications:student:${studentId}`);
if (cached) return JSON.parse(cached);

// Batch operations
await prisma.notification.updateMany({
  where: { id: { in: ids } },
  data: { isRead: true },
});

// Connection pooling (in .env)
DATABASE_URL="postgresql://...?connection_limit=20"
```

## Security Best Practices

```typescript
// ✅ Input validation
const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const result = schema.safeParse(req.body);
if (!result.success) {
  throw new ApiError(400, 'Invalid input');
}

// ✅ SQL injection prevention (use Prisma ORM)
// ❌ DON'T: raw queries without params
// ✅ DO: use Prisma parameterized queries

// ✅ Rate limiting
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
});
app.use('/api/', limiter);
```

## Code Review Checklist

Before committing:

- [ ] Code follows naming conventions
- [ ] No console.log() left (use logger)
- [ ] Error handling implemented
- [ ] TypeScript types are correct
- [ ] No secrets in code (.env variables)
- [ ] Tested manually
- [ ] Related index/cache added
- [ ] Logging added
- [ ] Commit message is clear

---

Following these practices ensures:
- ✅ Code is maintainable
- ✅ Performance is optimized
- ✅ Bugs are caught early
- ✅ Team can collaborate easily
