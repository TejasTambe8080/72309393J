/**
 * Frontend Logger Utility
 * Simple structured logging for browser
 */

const LOG_LEVEL = import.meta.env.VITE_LOG_LEVEL || 'info';

const levels = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

const currentLevel = levels[LOG_LEVEL] || levels.info;

/**
 * Format log message
 */
const formatMessage = (level, message, data) => {
  const timestamp = new Date().toISOString();
  const dataStr = data ? ` ${JSON.stringify(data)}` : '';
  return `[${timestamp}] ${level.toUpperCase()}: ${message}${dataStr}`;
};

/**
 * Logger object
 */
const logger = {
  /**
   * Debug level logging
   */
  debug: (message, data) => {
    if (currentLevel <= levels.debug) {
      console.debug(formatMessage('debug', message, data));
    }
  },

  /**
   * Info level logging
   */
  info: (message, data) => {
    if (currentLevel <= levels.info) {
      console.info(formatMessage('info', message, data));
    }
  },

  /**
   * Warning level logging
   */
  warn: (message, data) => {
    if (currentLevel <= levels.warn) {
      console.warn(formatMessage('warn', message, data));
    }
  },

  /**
   * Error level logging
   */
  error: (message, error) => {
    if (currentLevel <= levels.error) {
      const errorData = error?.message || error || '';
      console.error(formatMessage('error', message, errorData));
      if (error?.stack) {
        console.error(error.stack);
      }
    }
  },
};

export default logger;
