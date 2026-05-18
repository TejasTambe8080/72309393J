/**
 * NotificationList Component
 * Displays list of notifications with filters and pagination
 */

import React, { useState, useCallback } from 'react';
import {
  Box,
  Container,
  Paper,
  Stack,
  Button,
  CircularProgress,
  Typography,
  Pagination,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
} from '@mui/material';
import NotificationCard from './NotificationCard';

/**
 * NotificationList Component
 * @param {Object} props
 * @param {Array} props.notifications
 * @param {number} props.page
 * @param {number} props.pages
 * @param {Function} props.onPageChange
 * @param {Function} props.onFilterChange
 * @param {boolean} props.loading
 * @param {Function} props.onMarkAsRead
 * @param {Function} props.onDelete
 * @param {number} props.unreadCount
 * @param {string} props.filterType
 * @param {string} props.filterStatus
 */
export function NotificationList({
  notifications,
  page,
  pages,
  onPageChange,
  onFilterChange,
  loading,
  onMarkAsRead,
  onDelete,
  unreadCount,
  filterType,
  filterStatus,
}) {
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const handleMarkAllAsRead = useCallback(() => {
    // This would be implemented in the parent component
    console.log('Mark all as read');
  }, []);

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" sx={{ mb: 2, fontWeight: 600 }}>
          Notifications
        </Typography>

        {/* Unread Badge */}
        {unreadCount > 0 && (
          <Chip
            label={`${unreadCount} Unread`}
            color="primary"
            sx={{ mr: 1 }}
          />
        )}
      </Box>

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3, backgroundColor: '#fafafa' }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          {/* Type Filter */}
          <FormControl sx={{ minWidth: 150 }} size="small">
            <InputLabel>Type</InputLabel>
            <Select
              value={filterType}
              label="Type"
              onChange={(e) => onFilterChange({ type: e.target.value })}
            >
              <MenuItem value="">All Types</MenuItem>
              <MenuItem value="PLACEMENT">Placement</MenuItem>
              <MenuItem value="RESULT">Result</MenuItem>
              <MenuItem value="EVENT">Event</MenuItem>
            </Select>
          </FormControl>

          {/* Status Filter */}
          <FormControl sx={{ minWidth: 150 }} size="small">
            <InputLabel>Status</InputLabel>
            <Select
              value={filterStatus}
              label="Status"
              onChange={(e) => onFilterChange({ status: e.target.value })}
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="unread">Unread</MenuItem>
              <MenuItem value="read">Read</MenuItem>
            </Select>
          </FormControl>

          {/* Mark All as Read Button */}
          <Button
            variant="outlined"
            size="small"
            onClick={handleMarkAllAsRead}
            disabled={unreadCount === 0}
          >
            Mark All Read
          </Button>
        </Stack>
      </Paper>

      {/* Loading State */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
          <CircularProgress />
        </Box>
      ) : notifications.length === 0 ? (
        <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: '#fafafa' }}>
          <Typography color="textSecondary">
            No notifications found
          </Typography>
        </Paper>
      ) : (
        <>
          {/* Notifications List */}
          <Stack spacing={0}>
            {notifications.map((notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
                onMarkAsRead={onMarkAsRead}
                onDelete={onDelete}
              />
            ))}
          </Stack>

          {/* Pagination */}
          {pages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
              <Pagination
                count={pages}
                page={page}
                onChange={(e, newPage) => onPageChange(newPage)}
                color="primary"
              />
            </Box>
          )}
        </>
      )}
    </Container>
  );
}

export default NotificationList;
