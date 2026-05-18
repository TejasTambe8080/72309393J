// Centralized configuration for logging middleware
module.exports = {
  // Logging API Configuration
  api: {
    baseURL: process.env.LOGGING_API_URL || 'https://api.logging-service.com',
    timeout: parseInt(process.env.LOGGING_TIMEOUT || '5000'),
    retryCount: parseInt(process.env.LOGGING_RETRY_COUNT || '3'),
    retryDelay: parseInt(process.env.LOGGING_RETRY_DELAY || '1000'),
  },

  // Authentication Configuration
  auth: {
    username: process.env.LOGGING_USERNAME || 'default_user',
    password: process.env.LOGGING_PASSWORD || 'default_password',
    tokenEndpoint: process.env.LOGGING_TOKEN_ENDPOINT || '/auth/token',
    tokenCacheDuration: parseInt(process.env.TOKEN_CACHE_DURATION || '3600000'), // 1 hour
  },

  // Logging Configuration
  logging: {
    level: process.env.LOG_LEVEL || 'info', // debug, info, warn, error
    maxRetries: parseInt(process.env.MAX_RETRIES || '3'),
    retryDelay: parseInt(process.env.RETRY_DELAY || '1000'),
    batchSize: parseInt(process.env.BATCH_SIZE || '10'),
  },

  // Environment
  environment: process.env.NODE_ENV || 'development',
  isDevelopment: process.env.NODE_ENV !== 'production',
};
