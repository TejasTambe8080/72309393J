/**
 * Notification Controller
 * Handles HTTP requests for notifications
 */

const { notificationService } = require('../services/notificationService');
const logger = require('../utils/logger');

/**
 * Get all notifications with pagination and filtering
 */
const getNotifications = async (req, res) => {
  try {
    const { page = 1, limit = 10, type, isRead } = req.query;
    const studentId = req.userId;

    logger.debug({ page, limit, type, isRead, studentId }, 'Fetching notifications');

    const result = await notificationService.getNotifications(studentId, {
      page: parseInt(page),
      limit: parseInt(limit),
      type,
      isRead: isRead ? isRead === 'true' : undefined,
    });

    res.json({
      success: true,
      data: result.notifications,
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        pages: result.pages,
      },
    });
  } catch (error) {
    logger.error(error, 'Error fetching notifications');
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch notifications',
    });
  }
};

/**
 * Get unread notification count
 */
const getUnreadCount = async (req, res) => {
  try {
    const studentId = req.userId;

    logger.debug({ studentId }, 'Fetching unread count');

    const count = await notificationService.getUnreadCount(studentId);

    res.json({
      success: true,
      data: { unreadCount: count },
    });
  } catch (error) {
    logger.error(error, 'Error fetching unread count');
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch unread count',
    });
  }
};

/**
 * Get single notification by ID
 */
const getNotificationById = async (req, res) => {
  try {
    const { id } = req.params;
    const studentId = req.userId;

    logger.debug({ id, studentId }, 'Fetching notification');

    const notification = await notificationService.getNotificationById(parseInt(id), studentId);

    if (!notification) {
      return res.status(404).json({
        success: false,
        error: 'Notification not found',
      });
    }

    res.json({
      success: true,
      data: notification,
    });
  } catch (error) {
    logger.error(error, 'Error fetching notification');
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch notification',
    });
  }
};

/**
 * Mark notification as read
 */
const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const studentId = req.userId;

    logger.debug({ id, studentId }, 'Marking notification as read');

    const notification = await notificationService.markAsRead(parseInt(id), studentId);

    if (!notification) {
      return res.status(404).json({
        success: false,
        error: 'Notification not found',
      });
    }

    res.json({
      success: true,
      data: notification,
      message: 'Notification marked as read',
    });
  } catch (error) {
    logger.error(error, 'Error marking notification as read');
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to mark notification as read',
    });
  }
};

/**
 * Mark all notifications as read
 */
const markAllAsRead = async (req, res) => {
  try {
    const studentId = req.userId;

    logger.debug({ studentId }, 'Marking all notifications as read');

    const count = await notificationService.markAllAsRead(studentId);

    res.json({
      success: true,
      data: { markedCount: count },
      message: `${count} notifications marked as read`,
    });
  } catch (error) {
    logger.error(error, 'Error marking all notifications as read');
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to mark all as read',
    });
  }
};

module.exports = {
  getNotifications,
  getUnreadCount,
  getNotificationById,
  markAsRead,
  markAllAsRead,
};
