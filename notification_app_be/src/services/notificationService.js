/**
 * Notification Service
 * Contains business logic for notification operations
 */

const { notificationRepository } = require('../repositories/notificationRepository');
const logger = require('../utils/logger');

/**
 * Get all notifications with pagination and filtering
 */
const getNotifications = async (studentId, options = {}) => {
  try {
    const {
      page = 1,
      limit = 10,
      type,
      isRead,
    } = options;

    logger.debug({ studentId, page, limit, type, isRead }, 'Service: fetching notifications');

    const skip = (page - 1) * limit;

    // Build filter
    const filter = {
      studentId,
    };

    if (type) {
      filter.type = type;
    }

    if (isRead !== undefined) {
      filter.isRead = isRead;
    }

    // Get notifications
    const notifications = await notificationRepository.getNotifications(
      filter,
      skip,
      limit
    );

    // Get total count
    const total = await notificationRepository.countNotifications(filter);

    return {
      notifications,
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    };
  } catch (error) {
    logger.error(error, 'Service error: Failed to get notifications');
    throw error;
  }
};

/**
 * Get unread notification count
 */
const getUnreadCount = async (studentId) => {
  try {
    logger.debug({ studentId }, 'Service: fetching unread count');

    const count = await notificationRepository.countNotifications({
      studentId,
      isRead: false,
    });

    return count;
  } catch (error) {
    logger.error(error, 'Service error: Failed to get unread count');
    throw error;
  }
};

/**
 * Get single notification by ID
 */
const getNotificationById = async (id, studentId) => {
  try {
    logger.debug({ id, studentId }, 'Service: fetching notification');

    const notification = await notificationRepository.getNotificationById(id, studentId);

    return notification;
  } catch (error) {
    logger.error(error, 'Service error: Failed to get notification');
    throw error;
  }
};

/**
 * Mark notification as read
 */
const markAsRead = async (id, studentId) => {
  try {
    logger.debug({ id, studentId }, 'Service: marking notification as read');

    const notification = await notificationRepository.updateNotification(
      id,
      studentId,
      { isRead: true }
    );

    return notification;
  } catch (error) {
    logger.error(error, 'Service error: Failed to mark notification as read');
    throw error;
  }
};

/**
 * Mark all notifications as read
 */
const markAllAsRead = async (studentId) => {
  try {
    logger.debug({ studentId }, 'Service: marking all as read');

    const count = await notificationRepository.updateManyNotifications(
      { studentId, isRead: false },
      { isRead: true }
    );

    return count;
  } catch (error) {
    logger.error(error, 'Service error: Failed to mark all as read');
    throw error;
  }
};

/**
 * Create notification (for queue workers)
 */
const createNotification = async (data) => {
  try {
    logger.debug({ data }, 'Service: creating notification');

    const notification = await notificationRepository.createNotification(data);

    return notification;
  } catch (error) {
    logger.error(error, 'Service error: Failed to create notification');
    throw error;
  }
};

module.exports = {
  notificationService: {
    getNotifications,
    getUnreadCount,
    getNotificationById,
    markAsRead,
    markAllAsRead,
    createNotification,
  },
};
