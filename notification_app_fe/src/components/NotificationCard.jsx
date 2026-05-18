import React from 'react';
import {
  Card,
  CardContent,
  Box,
  Typography,
  Chip,
  Badge,
  Button,
  Stack,
} from '@mui/material';
import { formatRelativeTime, getNotificationTypeColor, getNotificationTypeLabel, getPriorityInfo } from '../utils/helpers';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import DeleteIcon from '@mui/icons-material/Delete';

/**
 * NotificationCard Component
 * Displays a single notification with actions
 */
function NotificationCard({ notification, onMarkRead, onDelete }) {
  const { id, title, message, type, isRead, priority, createdAt } = notification;
  const typeColor = getNotificationTypeColor(type);
  const typeLabel = getNotificationTypeLabel(type);
  const priorityInfo = getPriorityInfo(priority);
  const relativeTime = formatRelativeTime(createdAt);

  return (
    <Card
      sx={{
        mb: 2,
        opacity: isRead ? 0.7 : 1,
        borderLeft: `4px solid ${typeColor}`,
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: 3,
          transform: 'translateY(-2px)',
        },
      }}
    >
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Box flex={1}>
            {/* Header with title and badges */}
            <Box display="flex" alignItems="center" gap={1} mb={1}>
              {!isRead && (
                <Badge
                  badgeContent="●"
                  sx={{
                    '& .MuiBadge-badge': {
                      backgroundColor: '#FF5722',
                      color: '#FF5722',
                    },
                  }}
                />
              )}
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {title}
              </Typography>
            </Box>

            {/* Chips for type and priority */}
            <Box display="flex" gap={1} mb={2}>
              <Chip
                label={typeLabel}
                size="small"
                sx={{
                  backgroundColor: typeColor,
                  color: 'white',
                  fontWeight: 600,
                }}
              />
              <Chip
                label={priorityInfo.label}
                size="small"
                sx={{
                  backgroundColor: priorityInfo.color,
                  color: 'white',
                }}
              />
            </Box>

            {/* Message */}
            <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
              {message}
            </Typography>

            {/* Timestamp */}
            <Typography variant="caption" color="textSecondary">
              {relativeTime}
            </Typography>
          </Box>
        </Stack>

        {/* Action buttons */}
        <Box display="flex" gap={1} mt={2}>
          {!isRead && (
            <Button
              size="small"
              startIcon={<MarkEmailReadIcon />}
              onClick={() => onMarkRead(id)}
              variant="outlined"
            >
              Mark Read
            </Button>
          )}
          <Button
            size="small"
            startIcon={<DeleteIcon />}
            onClick={() => onDelete(id)}
            variant="outlined"
            color="error"
          >
            Delete
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default NotificationCard;
