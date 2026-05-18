/**
 * Redis Configuration
 * Initializes Redis client for caching and queues
 */

const redis = require('redis');
const logger = require('../utils/logger');

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';

// Create Redis client
const redisClient = redis.createClient({
  url: REDIS_URL,
});

// Handle connection events
redisClient.on('connect', () => {
  logger.info('Redis connected');
});

redisClient.on('error', (error) => {
  logger.error(error, 'Redis connection error');
});

// Connection config for BullMQ
const redisConfig = {
  url: REDIS_URL,
};

/**
 * Connect to Redis
 */
const connectRedis = async () => {
  try {
    await redisClient.connect();
    logger.info('Redis client connected');
  } catch (error) {
    logger.error(error, 'Failed to connect to Redis');
    throw error;
  }
};

/**
 * Disconnect from Redis
 */
const disconnectRedis = async () => {
  try {
    await redisClient.quit();
    logger.info('Redis client disconnected');
  } catch (error) {
    logger.error(error, 'Error disconnecting Redis');
  }
};

module.exports = {
  redisClient,
  redisConfig,
  connectRedis,
  disconnectRedis,
};
