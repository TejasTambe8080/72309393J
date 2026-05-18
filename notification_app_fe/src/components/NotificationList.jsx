import React from 'react';
import {
  Box,
  CircularProgress,
  Typography,
  Paper,
  Pagination,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
} from '@mui/material';
import NotificationCard from './NotificationCard';
import InboxIcon from '@mui/icons-material/Inbox';

/**
 * NotificationList Component
 * Displays list of notifications with filters and pagination
 */
function NotificationList({
  notifications,
  loading,
  error,
  page,
  totalPages,
  filters,
  onPageChange,
  onFilterChange,
  onMarkRead,
  onDelete,
}) {
  // Show loading state
  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" py={4}>
        <CircularProgress />
      </Box>
    );
  }

  // Show error state
  if (error) {
    return (
      <Paper sx={{ p: 3, bgcolor: '#FFEBEE', color: '#C62828' }}>
        <Typography variant="body1">Error: {error}</Typography>
      </Paper>
    );
  }

  // Show empty state
  if (!notifications || notifications.length === 0) {
    return (
      <Box display="flex" flexDirection="column" alignItems="center" py={4}>
        <InboxIcon sx={{ fontSize: 60, color: '#BDBDBD', mb: 2 }} />
        <Typography variant="h6" color="textSecondary">
          No notifications found
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth size="small">
              <InputLabel>Type</InputLabel>
              <Select
                value={filters.type || ''}
                label="Type"
                onChange={(e) => onFilterChange('type', e.target.value || null)}
              >
                <MenuItem value="">All Types</MenuItem>
                <MenuItem value="EVENT">Event</MenuItem>
                <MenuItem value="RESULT">Result</MenuItem>
                <MenuItem value="PLACEMENT">Placement</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select
                value={filters.isRead === null ? '' : filters.isRead}
                label="Status"
                onChange={(e) => {
                  const value = e.target.value;
                  onFilterChange('isRead', value === '' ? null : value === 'true');
                }}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="false">Unread</MenuItem>
                <MenuItem value="true">Read</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      {/* Notifications List */}
      <Box>
        {notifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
            onMarkRead={onMarkRead}
            onDelete={onDelete}
          />
        ))}
      </Box>

      {/* Pagination */}
      {totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={4}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(e, value) => onPageChange(value)}
            color="primary"
          />
        </Box>
      )}
    </Box>
  );
}

export default NotificationList;
