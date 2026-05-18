# Notification System Frontend

Production-grade notification dashboard built with React.js, TypeScript, Material UI, and Vite.

## Features

✅ **Responsive Design** - Mobile-first approach with Material UI  
✅ **Type-Safe** - Full TypeScript with strict mode  
✅ **Efficient Data Fetching** - React Query for caching and sync  
✅ **Clean Architecture** - Modular component structure  
✅ **Performance** - Code splitting, lazy loading, memoization  
✅ **Accessible** - WCAG 2.1 compliant UI  
✅ **Beautiful UI** - Material Design components  
✅ **Error Handling** - User-friendly error states  
✅ **Loading States** - Skeleton loaders  
✅ **Real-time Updates** - Optimistic updates  

## Quick Start

### Prerequisites
```bash
Node.js v18+
npm or yarn
```

### Installation

1. **Install dependencies**
```bash
cd notification_app_fe
npm install
```

2. **Start development server**
```bash
npm run dev
```

App runs on `http://localhost:5173`

## Project Structure

```
src/
├── api/              # API client setup & hooks
├── components/       # Reusable UI components
├── pages/            # Page components
├── hooks/            # Custom React hooks
├── context/          # React context for state
├── utils/            # Helper functions
├── styles/           # Global styles
├── types/            # TypeScript interfaces
├── App.tsx          # Main app component
└── main.tsx         # Entry point

public/
├── index.html       # HTML template
└── favicon.svg      # Favicon
```

## Components

### Pages
- **NotificationDashboard** - Main notification list page
- **NotificationDetail** - Single notification view
- **Settings** - User preferences

### Components
- **NotificationCard** - Individual notification display
- **NotificationList** - List with pagination
- **Filter** - Type and status filter
- **UnreadBadge** - Unread count indicator
- **LoadingSkeleton** - Loading state UI
- **EmptyState** - Empty list UI
- **Pagination** - Page navigation

## API Integration

### Setup

```typescript
// src/api/client.ts
import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:3000/api',
  timeout: 10000,
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
```

### Usage

```typescript
import { useQuery } from '@tanstack/react-query';
import apiClient from '../api/client';

function NotificationList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['notifications'],
    queryFn: async () => {
      const response = await apiClient.get('/notifications');
      return response.data.data;
    },
  });

  if (isLoading) return <LoadingSkeleton />;
  if (error) return <ErrorState />;
  return <div>{/* render data */}</div>;
}
```

## Custom Hooks

### useNotifications
```typescript
const { 
  notifications, 
  isLoading, 
  error,
  pagination,
  fetchMore 
} = useNotifications({
  page: 1,
  limit: 20,
  filter: 'PLACEMENT'
});
```

### useMarkAsRead
```typescript
const { mutate: markAsRead, isPending } = useMarkAsRead();

const handleRead = (notificationId: number) => {
  markAsRead(notificationId);
};
```

### useUnreadCount
```typescript
const { unreadCount, byType } = useUnreadCount();
// unreadCount: 5
// byType: { PLACEMENT: 2, RESULT: 2, EVENT: 1 }
```

## Features

### Notification List
- Display notifications with pagination
- Show unread badge
- Indicate notification type (color-coded)
- Show timestamp (relative - "2 hours ago")
- Click to mark as read
- Bulk actions (mark all as read)

### Filtering
- Filter by type (PLACEMENT, RESULT, EVENT)
- Filter by status (read, unread)
- Search by title/message
- Sort by date, priority

### Pagination
- Load more button
- Cursor-based pagination
- Jump to page
- Page size selector (10, 20, 50)

### Responsive Design
- Desktop: 3-column layout
- Tablet: 2-column layout
- Mobile: 1-column layout
- Touch-friendly buttons
- Optimized spacing and padding

## Styling

Using Material UI theming:

```typescript
// src/theme.ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

export default theme;
```

## Example: Notification Card Component

```typescript
interface NotificationCardProps {
  notification: Notification;
  onRead: (id: number) => void;
}

export const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
  onRead,
}) => {
  const getTypeColor = (type: NotificationType) => {
    switch (type) {
      case 'PLACEMENT':
        return 'success';
      case 'RESULT':
        return 'warning';
      case 'EVENT':
        return 'info';
    }
  };

  const getTypeLabel = (type: NotificationType) => {
    const labels = {
      PLACEMENT: '💼 Placement',
      RESULT: '📊 Result',
      EVENT: '📅 Event',
    };
    return labels[type];
  };

  return (
    <Card
      sx={{
        mb: 2,
        cursor: 'pointer',
        bgcolor: notification.isRead ? 'white' : '#f5f5f5',
        '&:hover': {
          boxShadow: 3,
        },
      }}
      onClick={() => onRead(notification.id)}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="start">
          <Box flex={1}>
            {!notification.isRead && (
              <Chip
                label="New"
                size="small"
                color="error"
                sx={{ mb: 1 }}
              />
            )}
            <Chip
              label={getTypeLabel(notification.type)}
              size="small"
              color={getTypeColor(notification.type)}
              variant="outlined"
              sx={{ mb: 1 }}
            />
            <Typography variant="h6" sx={{ mt: 1 }}>
              {notification.title}
            </Typography>
            <Typography
              variant="body2"
              color="textSecondary"
              sx={{ mt: 1 }}
            >
              {notification.message}
            </Typography>
          </Box>
          <Typography variant="caption" color="textSecondary">
            {formatDistanceToNow(new Date(notification.createdAt))}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};
```

## React Query Setup

```typescript
// src/api/queryClient.ts
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes
    },
  },
});

// In App.tsx
<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>
```

## Available Scripts

```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run preview          # Preview production build
npm run lint             # Run ESLint
```

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers

## Performance

### Code Splitting
```typescript
// Lazy load pages
const NotificationDashboard = lazy(() => 
  import('./pages/NotificationDashboard')
);
```

### Image Optimization
```typescript
// Use webp with fallback
<picture>
  <source srcSet="image.webp" type="image/webp" />
  <img src="image.png" alt="description" />
</picture>
```

### Memoization
```typescript
const MemoizedCard = React.memo(NotificationCard);
```

## Error Handling

```typescript
function ErrorBoundary({ error, retry }) {
  return (
    <Alert severity="error">
      <AlertTitle>Error Loading Notifications</AlertTitle>
      {error.message}
      <Button onClick={retry} sx={{ mt: 1 }}>
        Retry
      </Button>
    </Alert>
  );
}
```

## Accessibility

- Semantic HTML
- ARIA labels
- Keyboard navigation
- Color contrast compliance
- Focus indicators
- Screen reader support

## Mobile Responsive

### Breakpoints
- xs: 0px - 600px
- sm: 600px - 960px
- md: 960px - 1264px
- lg: 1264px - 1904px
- xl: 1904px+

### Mobile-First Design
```typescript
// Design for mobile first, then scale up
<Box
  sx={{
    p: 1, // Mobile padding
    [theme.breakpoints.up('md')]: {
      p: 2, // Tablet/Desktop padding
    },
  }}
>
  {/* content */}
</Box>
```

## Environment Variables

```env
VITE_API_URL=http://localhost:3000/api
VITE_LOG_LEVEL=debug
```

## Building for Production

```bash
npm run build
# Output: dist/

# Preview build
npm run preview
```

## Deployment

Deploy `dist/` folder to:
- Netlify
- Vercel
- AWS S3
- Any static hosting

## Common Issues

### API CORS Error
```bash
# Backend must have CORS configured
# In backend Express app:
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
```

### Token Not Persisting
```typescript
// Save token
localStorage.setItem('token', response.data.token);

// Retrieve token
const token = localStorage.getItem('token');
```

### React Query Not Working
```typescript
// Ensure QueryClientProvider wraps entire app
// Check devtools: npm install @tanstack/react-query-devtools
```

## Next Steps

- Add real-time updates with WebSocket
- Add notification preferences
- Add advanced filtering
- Add export functionality
- Add dark mode

## Support

For issues or questions, check the main README or create an issue.

---

Built with ❤️ for production use
