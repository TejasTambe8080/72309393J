/**
 * Utility Helper Functions
 * Formatting, mapping, and other reusable functions
 */

/**
 * Format relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  
  return date.toLocaleDateString();
}

/**
 * Get color for notification type
 */
export function getNotificationTypeColor(type) {
  const colors = {
    EVENT: '#2196F3',      // Blue
    RESULT: '#4CAF50',     // Green
    PLACEMENT: '#FF9800',  // Orange
  };
  return colors[type] || '#9E9E9E';
}

/**
 * Get display label for notification type
 */
export function getNotificationTypeLabel(type) {
  const labels = {
    EVENT: 'Event',
    RESULT: 'Result',
    PLACEMENT: 'Placement',
  };
  return labels[type] || type;
}

/**
 * Get priority label and color
 */
export function getPriorityInfo(priority) {
  const levels = {
    0: { label: 'Low', color: '#4CAF50' },      // Green
    1: { label: 'Medium', color: '#FF9800' },   // Orange
    2: { label: 'High', color: '#F44336' },     // Red
  };
  return levels[priority] || { label: 'Normal', color: '#757575' };
}

/**
 * Truncate text to specified length
 */
export function truncateText(text, length = 100) {
  if (!text) return '';
  return text.length > length ? `${text.substring(0, length)}...` : text;
}

/**
 * Format date for display
 */
export function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
