/**
 * NotificationCard Component
 * Reusable notification card component using Material UI
 */

import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Chip,
  Typography,
  IconButton,
  Box,
  Badge,
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import DeleteIcon from '@mui/icons-material/Delete';

/**
 * Get color based on notification type
 */
const getTypeColor = (type) => {
  switch (type) {
    case 'PLACEMENT':
      return 'success';
    case 'RESULT':
      return 'info';
    case 'EVENT':
      return 'warning';
    default:
      return 'default';
  }
};

/**
 * Get priority label
 */
const getPriorityLabel = (priority) => {
  switch (priority) {
    case 2:
      return 'High';
    case 1:
      return 'Normal';
    case 0:
      return 'Low';
    default:
      return 'Normal';
  }
};

/**
 * Format relative time
 */
const formatRelativeTime = (date) => {
  const now = new Date();
  const diffMs = now - new Date(date);
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return new Date(date).toLocaleDateString();
};

/**
 * NotificationCard Component
 * @param {Object} props
 * @param {Object} props.notification
 * @param {string} props.notification.id
 * @param {string} props.notification.title
 * @param {string} props.notification.message
 * @param {string} props.notification.type
 * @param {number} props.notification.priority
 * @param {boolean} props.notification.isRead
 * @param {string} props.notification.createdAt
 * @param {Function} props.onMarkAsRead
 * @param {Function} props.onDelete
 */
export function NotificationCard({ notification, onMarkAsRead, onDelete }) {
  return (
    <Card
      sx={{
        mb: 1.5,
        backgroundColor: notification.isRead ? '#fafafa' : '#f5f5f5',
        borderLeft: notification.isRead ? 'none' : '4px solid #1976d2',
        transition: 'all 0.2s ease',
        '&:hover': {
          boxShadow: 2,
          backgroundColor: notification.isRead ? '#fafafa' : '#f0f0f0',
        },
      }}
    >
      <CardContent sx={{ pb: 1 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            mb: 1,
          }}
        >
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mb: 0.5 }}>
              {!notification.isRead && (
                <Badge
                  badgeContent={1}
                  color="primary"
                  sx={{
                    '& .MuiBadge-badge': {
                      right: -10,
                      top: 8,
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                    },
                  }}
                />
              )}
              <Typography
                variant="h6"
                sx={{
                  fontWeight: notification.isRead ? 400 : 600,
                  color: notification.isRead ? '#666' : '#000',
                }}
              >
                {notification.title}
              </Typography>
            </Box>

            <Typography
              variant="body2"
              color="textSecondary"
              sx={{ mb: 1, color: '#666' }}
            >
              {notification.message}
            </Typography>

            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Chip
                label={notification.type}
                size="small"
                color={getTypeColor(notification.type)}
                variant="outlined"
              />
              <Chip
                label={getPriorityLabel(notification.priority)}
                size="small"
                variant="outlined"
              />
              <Typography variant="caption" color="textSecondary">
                {formatRelativeTime(notification.createdAt)}
              </Typography>
            </Box>
          </Box>
        </Box>
      </CardContent>

      <CardActions sx={{ pt: 0, display: 'flex', justifyContent: 'flex-end' }}>
        {!notification.isRead && (
          <IconButton
            size="small"
            title="Mark as read"
            onClick={() => onMarkAsRead(notification.id)}
            sx={{ color: '#1976d2' }}
          >
            <CheckIcon fontSize="small" />
          </IconButton>
        )}
        <IconButton
          size="small"
          title="Delete"
          onClick={() => onDelete(notification.id)}
          sx={{ color: '#d32f2f' }}
        >
          <DeleteIcon fontSize="small" />
        </IconButton>
      </CardActions>
    </Card>
  );
}

export default NotificationCard;
