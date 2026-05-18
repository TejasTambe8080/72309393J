/**
 * Logger Utility
 * Structured logging with Pino
 */

const pino = require('pino');
const pinoPretty = require('pino-pretty');

const LOG_LEVEL = process.env.LOG_LEVEL || 'info';

// Create logger with pretty printing for development
const logger = pino(
  {
    level: LOG_LEVEL,
    timestamp: pino.stdTimeFunctions.isoTime,
  },
  LOG_LEVEL === 'debug'
    ? pinoPretty({
        colorize: true,
        translateTime: 'SYS:standard',
        ignore: 'pid,hostname',
      })
    : undefined
);

module.exports = logger;
