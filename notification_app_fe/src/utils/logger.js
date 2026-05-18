/**
 * Frontend Logger Utility
 * Simple logging with timestamp and level filtering
 */

const LOG_LEVELS = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

const currentLogLevel = LOG_LEVELS[import.meta.env.VITE_LOG_LEVEL || 'info'];

/**
 * Format log message with timestamp
 */
function formatMessage(level, message, data = null) {
  const timestamp = new Date().toISOString();
  const prefix = `[${timestamp}] [${level.toUpperCase()}]`;
  return data ? `${prefix} ${message} - ${JSON.stringify(data)}` : `${prefix} ${message}`;
}

/**
 * Logger object with different log levels
 */
const logger = {
  debug: (message, data) => {
    if (LOG_LEVELS.debug >= currentLogLevel) {
      console.debug(formatMessage('debug', message, data), data || '');
    }
  },
  info: (message, data) => {
    if (LOG_LEVELS.info >= currentLogLevel) {
      console.info(formatMessage('info', message, data), data || '');
    }
  },
  warn: (message, data) => {
    if (LOG_LEVELS.warn >= currentLogLevel) {
      console.warn(formatMessage('warn', message, data), data || '');
    }
  },
  error: (message, data) => {
    if (LOG_LEVELS.error >= currentLogLevel) {
      console.error(formatMessage('error', message, data), data || '');
    }
  },
};

export default logger;
