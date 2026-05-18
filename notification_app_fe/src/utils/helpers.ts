/**
 * Helper functions for notifications
 * Using vanilla JavaScript (no TypeScript)
 */

/**
 * Format date to relative time (e.g., "2 hours ago")
 * @param {Date|string} date
 * @returns {string}
 */
export const formatRelativeTime = (date) => {
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    const now = new Date()
    const diffMs = now - dateObj
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'just now'
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`
    return dateObj.toLocaleDateString()
  } catch {
    return 'Invalid date'
  }
}

/**
 * Format date to readable format
 * @param {Date|string} date
 * @returns {string}
 */
export const formatReadableDate = (date) => {
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    return dateObj.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return 'Invalid date'
  }
}

/**
 * Truncate text to specified length
 * @param {string} text
 * @param {number} length
 * @returns {string}
 */
export const truncateText = (text, length) => {
  if (text.length <= length) return text
  return text.substring(0, length) + '...'
}

/**
 * Get notification type color
 * @param {string} type - PLACEMENT, RESULT, or EVENT
 * @returns {string}
 */
export const getNotificationTypeColor = (type) => {
  switch (type) {
    case 'PLACEMENT':
      return 'success'
    case 'RESULT':
      return 'warning'
    case 'EVENT':
      return 'info'
    default:
      return 'info'
  }
}

/**
 * Get notification type label with emoji
 * @param {string} type - PLACEMENT, RESULT, or EVENT
 * @returns {string}
 */
export const getNotificationTypeLabel = (type) => {
  const labels = {
    PLACEMENT: '💼 Placement',
    RESULT: '📊 Result',
    EVENT: '📅 Event',
  }
  return labels[type] || 'Unknown'
}

/**
 * Sort notifications by priority
 * @param {Array} notifications
 * @returns {Array}
 */
export const sortByPriority = (notifications) => {
  const typeOrder = { PLACEMENT: 0, RESULT: 1, EVENT: 2 }
  return [...notifications].sort((a, b) => {
    // First by type priority
    if (typeOrder[a.type] !== typeOrder[b.type]) {
      return typeOrder[a.type] - typeOrder[b.type]
    }
    // Then unread first
    if (a.isRead !== b.isRead) {
      return a.isRead ? 1 : -1
    }
    // Then by date (recent first)
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })
}

