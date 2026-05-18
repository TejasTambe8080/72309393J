/**
 * Queue Worker
 * BullMQ worker for processing notification jobs
 */

const { Worker } = require('bullmq');
const { redisConfig } = require('../config/redis');
const { notificationService } = require('../services/notificationService');
const logger = require('../utils/logger');

const QUEUE_NAME = 'notifications';

/**
 * Create and start notification worker
 */
const createNotificationWorker = () => {
  const worker = new Worker(
    QUEUE_NAME,
    async (job) => {
      try {
        logger.info({ jobId: job.id }, `Processing job ${job.id}`);

        const { studentId, type, title, message, priority = 1 } = job.data;

        // Create notification in database
        const notification = await notificationService.createNotification({
          studentId,
          type,
          title,
          message,
          priority,
          isRead: false,
        });

        logger.info(
          { jobId: job.id, notificationId: notification.id },
          'Notification created successfully'
        );

        return { success: true, notificationId: notification.id };
      } catch (error) {
        logger.error(error, `Error processing job ${job.id}`);
        throw error;
      }
    },
    {
      connection: redisConfig,
      concurrency: 10,          // Process 10 jobs in parallel
      maxStalledCount: 2,       // Retry if stalled
    }
  );

  // Event handlers
  worker.on('completed', (job, result) => {
    logger.info({ jobId: job.id, result }, 'Job completed');
  });

  worker.on('failed', (job, error) => {
    logger.error(
      { jobId: job.id, error: error.message, attempts: job.attemptsMade },
      'Job failed'
    );
  });

  worker.on('error', (error) => {
    logger.error(error, 'Worker error');
  });

  return worker;
};

module.exports = {
  createNotificationWorker,
  QUEUE_NAME,
};

// Run if executed directly
if (require.main === module) {
  logger.info('Starting Notification Queue Worker...');
  createNotificationWorker();
}

