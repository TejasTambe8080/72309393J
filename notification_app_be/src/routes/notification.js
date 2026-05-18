/**
 * Notification Routes
 * API endpoints for notification operations
 */

const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const notificationController = require('../controllers/notificationController');

// IMPORTANT: Specific routes must come BEFORE generic routes with parameters
// Otherwise /unread-count will be caught by /:id matcher

// GET /api/notifications/unread-count - Get unread count (MUST be before /:id)
router.get('/unread-count', authMiddleware, notificationController.getUnreadCount);

// PATCH /api/notifications/read-all - Mark all as read (MUST be before /:id)
router.patch('/read-all', authMiddleware, notificationController.markAllAsRead);

// GET /api/notifications - Get all notifications with pagination
router.get('/', authMiddleware, notificationController.getNotifications);

// GET /api/notifications/:id - Get single notification
router.get('/:id', authMiddleware, notificationController.getNotificationById);

// PATCH /api/notifications/:id/read - Mark as read
router.patch('/:id/read', authMiddleware, notificationController.markAsRead);

module.exports = router;
