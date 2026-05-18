/**
 * Centralized logging utility for frontend
 * Using vanilla JavaScript (no TypeScript)
 */

const LOG_LEVELS = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
}

const getLogLevel = () => {
  const level = import.meta.env.VITE_LOG_LEVEL || 'info'
  return level
}

const getCurrentLogLevel = () => {
  return LOG_LEVELS[getLogLevel()]
}

const formatLog = (level, message, data) => {
  const timestamp = new Date().toISOString()
  const levelStr = level.toUpperCase()
  const dataStr = data ? ` - ${JSON.stringify(data)}` : ''
  return `[${timestamp}] ${levelStr}: ${message}${dataStr}`
}

export const logger = {
  debug: (message, data) => {
    if (LOG_LEVELS.debug >= getCurrentLogLevel()) {
      console.debug(formatLog('debug', message, data))
    }
  },
  
  info: (message, data) => {
    if (LOG_LEVELS.info >= getCurrentLogLevel()) {
      console.log(formatLog('info', message, data))
    }
  },
  
  warn: (message, data) => {
    if (LOG_LEVELS.warn >= getCurrentLogLevel()) {
      console.warn(formatLog('warn', message, data))
    }
  },
  
  error: (message, error) => {
    if (LOG_LEVELS.error >= getCurrentLogLevel()) {
      const data = error instanceof Error ? error.message : error
      console.error(formatLog('error', message, data))
    }
  },
}

export default logger

