/**
 * Notification Repository
 * Data access layer for notifications using Prisma
 */

const { PrismaClient } = require('@prisma/client');
const logger = require('../utils/logger');

const prisma = new PrismaClient();

/**
 * Get notifications with filters and pagination
 */
const getNotifications = async (filter, skip, limit) => {
  try {
    logger.debug({ filter, skip, limit }, 'Repository: getting notifications');

    const notifications = await prisma.notification.findMany({
      where: filter,
      orderBy: [
        { isRead: 'asc' },        // Unread first
        { priority: 'desc' },      // Higher priority first
        { createdAt: 'desc' },     // Newest first
      ],
      skip,
      take: limit,
    });

    return notifications;
  } catch (error) {
    logger.error(error, 'Repository error: Failed to get notifications');
    throw error;
  }
};

/**
 * Count notifications with filters
 */
const countNotifications = async (filter) => {
  try {
    logger.debug({ filter }, 'Repository: counting notifications');

    const count = await prisma.notification.count({
      where: filter,
    });

    return count;
  } catch (error) {
    logger.error(error, 'Repository error: Failed to count notifications');
    throw error;
  }
};

/**
 * Get single notification by ID
 */
const getNotificationById = async (id, studentId) => {
  try {
    logger.debug({ id, studentId }, 'Repository: getting notification by ID');

    const notification = await prisma.notification.findFirst({
      where: {
        id,
        studentId,
      },
    });

    return notification;
  } catch (error) {
    logger.error(error, 'Repository error: Failed to get notification by ID');
    throw error;
  }
};

/**
 * Update single notification
 */
const updateNotification = async (id, studentId, data) => {
  try {
    logger.debug({ id, studentId, data }, 'Repository: updating notification');

    const notification = await prisma.notification.updateMany({
      where: {
        id,
        studentId,
      },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });

    // Return the updated notification
    return await getNotificationById(id, studentId);
  } catch (error) {
    logger.error(error, 'Repository error: Failed to update notification');
    throw error;
  }
};

/**
 * Update multiple notifications
 */
const updateManyNotifications = async (filter, data) => {
  try {
    logger.debug({ filter, data }, 'Repository: updating many notifications');

    const result = await prisma.notification.updateMany({
      where: filter,
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });

    return result.count;
  } catch (error) {
    logger.error(error, 'Repository error: Failed to update many notifications');
    throw error;
  }
};

/**
 * Create notification
 */
const createNotification = async (data) => {
  try {
    logger.debug({ data }, 'Repository: creating notification');

    const notification = await prisma.notification.create({
      data: {
        ...data,
        isRead: false,
        priority: data.priority || 1,
      },
    });

    return notification;
  } catch (error) {
    logger.error(error, 'Repository error: Failed to create notification');
    throw error;
  }
};

/**
 * Delete notification
 */
const deleteNotification = async (id, studentId) => {
  try {
    logger.debug({ id, studentId }, 'Repository: deleting notification');

    const result = await prisma.notification.deleteMany({
      where: {
        id,
        studentId,
      },
    });

    return result.count > 0;
  } catch (error) {
    logger.error(error, 'Repository error: Failed to delete notification');
    throw error;
  }
};

module.exports = {
  notificationRepository: {
    getNotifications,
    countNotifications,
    getNotificationById,
    updateNotification,
    updateManyNotifications,
    createNotification,
    deleteNotification,
  },
};
