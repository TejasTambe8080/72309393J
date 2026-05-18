# 📋 Testing Guide - Complete API Reference

## Overview

This guide provides step-by-step instructions for testing all notification system APIs using curl or Postman.

---

## Prerequisites

- Backend running on `http://localhost:3000`
- Frontend running on `http://localhost:5173`
- PostgreSQL connected
- Redis running
- Test data seeded

---

## Environment Setup

### Get Test Token

First, create a student in the database and get a token (or use the seed data):

```bash
# Sample student ID from seed data
STUDENT_ID="CS2021001"

# Generate a test token (replace with your actual token generation)
# For now, we'll use a manual token. In production, implement login endpoint.
```

### Set Environment Variables

```bash
# For easier testing, set these variables:
export API_URL="http://localhost:3000/api"
export STUDENT_ID="CS2021001"
export TOKEN="your_jwt_token_here"
```

---

## API Endpoints Testing

### 1. Health Check

Check if backend is running:

```bash
curl -X GET http://localhost:3000/health
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2026-05-18T10:30:45.000Z"
}
```

---

### 2. Get Unread Count

Get total unread notifications:

```bash
curl -X GET http://localhost:3000/api/notifications/unread-count \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "unreadCount": 2
  }
}
```

---

### 3. Get All Notifications (with Pagination)

Fetch notifications with pagination:

```bash
# Get page 1 with 10 items per page
curl -X GET "http://localhost:3000/api/notifications?page=1&limit=10" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

**Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid-1",
      "studentId": "CS2021001",
      "type": "PLACEMENT",
      "title": "Campus Drive - Google",
      "message": "You have been shortlisted for Google campus drive",
      "isRead": false,
      "priority": 2,
      "createdAt": "2026-05-18T10:00:00.000Z",
      "updatedAt": "2026-05-18T10:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5,
    "pages": 1
  }
}
```

---

### 4. Filter by Type

Get only placement notifications:

```bash
curl -X GET "http://localhost:3000/api/notifications?type=PLACEMENT" \
  -H "Authorization: Bearer $TOKEN"
```

**Query Parameters:**
- `type` - Filter by notification type (PLACEMENT, RESULT, EVENT)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

**Filter Examples:**
```bash
# Placement notifications
curl -X GET "http://localhost:3000/api/notifications?type=PLACEMENT"

# Result notifications
curl -X GET "http://localhost:3000/api/notifications?type=RESULT"

# Event notifications  
curl -X GET "http://localhost:3000/api/notifications?type=EVENT"
```

---

### 5. Filter by Status

Get only unread notifications:

```bash
curl -X GET "http://localhost:3000/api/notifications?isRead=false" \
  -H "Authorization: Bearer $TOKEN"
```

**Status Filters:**
```bash
# Unread only
curl -X GET "http://localhost:3000/api/notifications?isRead=false"

# Read only
curl -X GET "http://localhost:3000/api/notifications?isRead=true"
```

---

### 6. Combined Filters

Get unread placement notifications:

```bash
curl -X GET "http://localhost:3000/api/notifications?type=PLACEMENT&isRead=false" \
  -H "Authorization: Bearer $TOKEN"
```

---

### 7. Get Single Notification

Fetch a specific notification by ID:

```bash
# Replace uuid-1 with actual notification ID
curl -X GET "http://localhost:3000/api/notifications/uuid-1" \
  -H "Authorization: Bearer $TOKEN"
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid-1",
    "studentId": "CS2021001",
    "type": "PLACEMENT",
    "title": "Campus Drive - Google",
    "message": "You have been shortlisted for Google campus drive",
    "isRead": false,
    "priority": 2,
    "createdAt": "2026-05-18T10:00:00.000Z",
    "updatedAt": "2026-05-18T10:00:00.000Z"
  }
}
```

---

### 8. Mark Single Notification as Read

Update a notification to mark it as read:

```bash
curl -X PATCH "http://localhost:3000/api/notifications/uuid-1/read" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid-1",
    "studentId": "CS2021001",
    "type": "PLACEMENT",
    "title": "Campus Drive - Google",
    "message": "You have been shortlisted for Google campus drive",
    "isRead": true,
    "priority": 2,
    "createdAt": "2026-05-18T10:00:00.000Z",
    "updatedAt": "2026-05-18T10:00:00.000Z"
  },
  "message": "Notification marked as read"
}
```

---

### 9. Mark All Notifications as Read

Bulk mark all unread notifications as read:

```bash
curl -X PATCH "http://localhost:3000/api/notifications/read-all" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "markedCount": 5
  },
  "message": "5 notifications marked as read"
}
```

---

## Testing Workflow

### Complete Testing Sequence

1. **Check Health**
   ```bash
   curl http://localhost:3000/health
   ```

2. **Get Unread Count**
   ```bash
   curl -X GET http://localhost:3000/api/notifications/unread-count \
     -H "Authorization: Bearer $TOKEN"
   ```

3. **Get All Notifications**
   ```bash
   curl -X GET "http://localhost:3000/api/notifications?page=1&limit=10" \
     -H "Authorization: Bearer $TOKEN"
   ```

4. **Filter by Type**
   ```bash
   curl -X GET "http://localhost:3000/api/notifications?type=PLACEMENT" \
     -H "Authorization: Bearer $TOKEN"
   ```

5. **Get Single Notification**
   ```bash
   # Use an ID from step 3
   curl -X GET "http://localhost:3000/api/notifications/{id}" \
     -H "Authorization: Bearer $TOKEN"
   ```

6. **Mark as Read**
   ```bash
   curl -X PATCH "http://localhost:3000/api/notifications/{id}/read" \
     -H "Authorization: Bearer $TOKEN"
   ```

7. **Mark All as Read**
   ```bash
   curl -X PATCH "http://localhost:3000/api/notifications/read-all" \
     -H "Authorization: Bearer $TOKEN"
   ```

---

## Postman Collection

### Import into Postman

Create a new collection with these requests:

#### Variables
```
{
  "api_url": "http://localhost:3000/api",
  "token": "your_jwt_token_here",
  "notification_id": "uuid-from-response"
}
```

#### Requests

**1. Health Check**
- Method: GET
- URL: `http://localhost:3000/health`

**2. Get Unread Count**
- Method: GET
- URL: `{{api_url}}/notifications/unread-count`
- Headers: `Authorization: Bearer {{token}}`

**3. Get All Notifications**
- Method: GET
- URL: `{{api_url}}/notifications?page=1&limit=10`
- Headers: `Authorization: Bearer {{token}}`

**4. Get Notifications by Type**
- Method: GET
- URL: `{{api_url}}/notifications?type=PLACEMENT`
- Headers: `Authorization: Bearer {{token}}`

**5. Get Single Notification**
- Method: GET
- URL: `{{api_url}}/notifications/{{notification_id}}`
- Headers: `Authorization: Bearer {{token}}`

**6. Mark as Read**
- Method: PATCH
- URL: `{{api_url}}/notifications/{{notification_id}}/read`
- Headers: `Authorization: Bearer {{token}}`

**7. Mark All as Read**
- Method: PATCH
- URL: `{{api_url}}/notifications/read-all`
- Headers: `Authorization: Bearer {{token}}`

---

## Frontend Testing

### Open Frontend
```
http://localhost:5173
```

### Test Features

1. **View Notifications**
   - Should display list of notifications
   - Should show unread badge on top

2. **Pagination**
   - Click next/previous pages
   - Should fetch new data

3. **Filters**
   - Filter by type: PLACEMENT, RESULT, EVENT
   - Filter by status: Read, Unread
   - Should update list dynamically

4. **Mark as Read**
   - Click check icon on notification
   - Should remove unread badge
   - Should update unread count

5. **Responsive Design**
   - Test on mobile (Chrome DevTools)
   - Should be responsive
   - Touch-friendly buttons

---

## Error Testing

### Test Error Cases

**1. Missing Token**
```bash
curl -X GET http://localhost:3000/api/notifications
```
Expected: 401 Unauthorized

**2. Invalid Token**
```bash
curl -X GET http://localhost:3000/api/notifications \
  -H "Authorization: Bearer invalid_token"
```
Expected: 401 Invalid or expired token

**3. Invalid Notification ID**
```bash
curl -X GET http://localhost:3000/api/notifications/invalid-id \
  -H "Authorization: Bearer $TOKEN"
```
Expected: 404 Notification not found

**4. Invalid Query Parameters**
```bash
curl -X GET "http://localhost:3000/api/notifications?page=abc" \
  -H "Authorization: Bearer $TOKEN"
```
Expected: 400 Bad Request

---

## Performance Testing

### Test Pagination Performance

```bash
# Test different page sizes
for page in 1 2 3 4 5; do
  time curl -X GET "http://localhost:3000/api/notifications?page=$page&limit=10" \
    -H "Authorization: Bearer $TOKEN"
done
```

### Expected Performance
- Response time: < 100ms
- No errors
- Correct pagination info

---

## Database Verification

### Check Data

```bash
# Open Prisma Studio
npm run prisma:studio
```

This opens http://localhost:5555 where you can:
- View all students
- View all notifications
- Edit/create test data
- Run queries

---

## Troubleshooting

### Token Errors

If you get "Invalid or expired token":
1. Check token is in header
2. Check Authorization format: `Bearer TOKEN`
3. Regenerate token

### Database Errors

If you get "Database connection failed":
1. Check PostgreSQL is running
2. Check DATABASE_URL in .env
3. Run migrations: `npm run prisma:migrate`

### API Not Found

If you get "404 Route not found":
1. Check endpoint URL is correct
2. Check method (GET, PATCH, etc.)
3. Check headers include Content-Type

---

## Sample cURL Script

Create `test-api.sh`:

```bash
#!/bin/bash

API_URL="http://localhost:3000/api"
TOKEN="$1"

if [ -z "$TOKEN" ]; then
  echo "Usage: ./test-api.sh <token>"
  exit 1
fi

echo "=== Health Check ==="
curl -s http://localhost:3000/health | jq .

echo -e "\n=== Unread Count ==="
curl -s -X GET "$API_URL/notifications/unread-count" \
  -H "Authorization: Bearer $TOKEN" | jq .

echo -e "\n=== All Notifications ==="
curl -s -X GET "$API_URL/notifications?page=1&limit=10" \
  -H "Authorization: Bearer $TOKEN" | jq .

echo -e "\n=== Placement Notifications ==="
curl -s -X GET "$API_URL/notifications?type=PLACEMENT" \
  -H "Authorization: Bearer $TOKEN" | jq .

echo -e "\n=== Unread Notifications ==="
curl -s -X GET "$API_URL/notifications?isRead=false" \
  -H "Authorization: Bearer $TOKEN" | jq .
```

Run it:
```bash
chmod +x test-api.sh
./test-api.sh YOUR_TOKEN
```

---

## Response Status Codes

| Code | Meaning |
|------|---------|
| 200  | Success |
| 400  | Bad Request |
| 401  | Unauthorized |
| 404  | Not Found |
| 500  | Server Error |

---

## Next Steps

After testing all APIs:

1. ✅ Verify all endpoints work
2. ✅ Test error handling
3. ✅ Test frontend integration
4. ✅ Test with real JWT tokens
5. ✅ Load test with multiple requests
6. ✅ Test with production data

---

**Happy Testing! 🧪**
