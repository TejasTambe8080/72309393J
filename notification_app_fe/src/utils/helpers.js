/**
 * Helper Utilities
 * Common utility functions for the frontend
 */

/**
 * Format relative time (e.g., "2 hours ago")
 */
export const formatRelativeTime = (date) => {
  const now = new Date();
  const diff = now - new Date(date);

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  const weeks = Math.floor(diff / 604800000);
  const months = Math.floor(diff / 2592000000);

  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  if (weeks < 4) return `${weeks}w ago`;
  if (months < 12) return `${months}mo ago`;

  return new Date(date).toLocaleDateString();
};

/**
 * Get notification type color
 */
export const getNotificationTypeColor = (type) => {
  const colors = {
    PLACEMENT: 'success',
    RESULT: 'info',
    EVENT: 'warning',
  };
  return colors[type] || 'default';
};

/**
 * Get priority label
 */
export const getPriorityLabel = (priority) => {
  const labels = {
    0: 'Low',
    1: 'Normal',
    2: 'High',
  };
  return labels[priority] || 'Normal';
};

/**
 * Truncate text to specified length
 */
export const truncateText = (text, length = 100) => {
  if (!text) return '';
  if (text.length <= length) return text;
  return `${text.substring(0, length)}...`;
};

/**
 * Sort notifications by priority
 */
export const sortByPriority = (notifications) => {
  return [...notifications].sort((a, b) => {
    // Unread first
    if (a.isRead !== b.isRead) {
      return a.isRead ? 1 : -1;
    }
    // Higher priority first
    if (a.priority !== b.priority) {
      return b.priority - a.priority;
    }
    // Newer first
    return new Date(b.createdAt) - new Date(a.createdAt);
  });
};

/**
 * Parse API error message
 */
export const getErrorMessage = (error) => {
  if (error.response?.data?.error) {
    return error.response.data.error;
  }
  if (error.message) {
    return error.message;
  }
  return 'An error occurred';
};

export default {
  formatRelativeTime,
  getNotificationTypeColor,
  getPriorityLabel,
  truncateText,
  sortByPriority,
  getErrorMessage,
};
