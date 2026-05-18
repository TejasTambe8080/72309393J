/**
 * Frontend Type Definitions (JSDoc style)
 * Using vanilla JavaScript instead of TypeScript
 */

/**
 * @typedef {Object} Notification
 * @property {number} id
 * @property {number} studentId
 * @property {'PLACEMENT'|'RESULT'|'EVENT'} type
 * @property {string} title
 * @property {string} message
 * @property {boolean} isRead
 * @property {number} priority
 * @property {Object} metadata
 * @property {Date} createdAt
 * @property {Date} updatedAt
 */

/**
 * @typedef {Object} Student
 * @property {number} id
 * @property {string} rollNo
 * @property {string} email
 * @property {string} name
 * @property {Date} createdAt
 * @property {Date} updatedAt
 */

/**
 * @typedef {'PLACEMENT'|'RESULT'|'EVENT'} NotificationType
 */

/**
 * @typedef {Object} PaginationMeta
 * @property {number} page
 * @property {number} limit
 * @property {number} total
 * @property {number} pages
 */

/**
 * @typedef {Object} ApiResponse
 * @property {boolean} success
 * @property {*} data
 * @property {string} error
 * @property {string} message
 * @property {string} timestamp
 */

/**
 * @typedef {Object} NotificationFilter
 * @property {NotificationType} type
 * @property {boolean} isRead
 * @property {string} search
 * @property {'createdAt'|'priority'} sortBy
 * @property {'asc'|'desc'} sortOrder
 */

export {}

