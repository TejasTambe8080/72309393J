const apiClient = require('./apiClient');
const config = require('./config');

/**
 * Log levels
 */
const LOG_LEVELS = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

/**
 * Get current log level from config
 */
function getCurrentLogLevel() {
  return LOG_LEVELS[config.logging.level] || LOG_LEVELS.info;
}

/**
 * Format log message with timestamp
 */
function formatLog(level, package, message, stack = null) {
  return {
    timestamp: new Date().toISOString(),
    level,
    package,
    message,
    stack,
    environment: config.environment,
  };
}

/**
 * Send log to external logging API with retry logic
 * @param {string} level - Log level (debug, info, warn, error)
 * @param {string} packageName - Package/module name
 * @param {string} message - Log message
 * @param {string} stack - Stack trace (optional)
 */
async function log(level, packageName, message, stack = null) {
  try {
    // Check if log level should be processed
    if (LOG_LEVELS[level] < getCurrentLogLevel()) {
      return; // Skip logging for levels below configured level
    }

    const logData = formatLog(level, packageName, message, stack);

    // Retry logic
    let lastError;
    for (let attempt = 1; attempt <= config.logging.maxRetries; attempt++) {
      try {
        await apiClient.post('/logs', logData);
        return; // Success
      } catch (error) {
        lastError = error;
        if (attempt < config.logging.maxRetries) {
          const delay = config.logging.retryDelay * attempt;
          await new Promise((resolve) => setTimeout(resolve, delay));
        }
      }
    }

    // Log locally if external logging fails
    console.error(
      `[${level.toUpperCase()}] ${packageName}: Failed to send log after ${config.logging.maxRetries} retries`,
      lastError?.message
    );
  } catch (error) {
    // Fallback to console
    console.error(`[ERROR] Logger: ${error.message}`);
  }
}

/**
 * Convenience methods for different log levels
 */
const logger = {
  debug: (packageName, message, stack) => log('debug', packageName, message, stack),
  info: (packageName, message, stack) => log('info', packageName, message, stack),
  warn: (packageName, message, stack) => log('warn', packageName, message, stack),
  error: (packageName, message, stack) => log('error', packageName, message, stack),
};

module.exports = logger;
