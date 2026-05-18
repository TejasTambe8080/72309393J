import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  Chip,
  Button,
  Stack,
  Alert,
} from '@mui/material';
import NotificationList from '../components/NotificationList';
import apiClient from '../api/client';
import logger from '../utils/logger';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';

/**
 * Dashboard Page
 * Main page displaying notifications and unread count
 */
function DashboardPage() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({
    type: null,
    isRead: null,
  });
  const [successMessage, setSuccessMessage] = useState(null);

  // Fetch unread count
  const fetchUnreadCount = async () => {
    try {
      const response = await apiClient.get('/notifications/unread-count');
      if (response.data.success) {
        setUnreadCount(response.data.data.unreadCount);
      }
    } catch (err) {
      logger.error('Failed to fetch unread count', err);
    }
  };

  // Fetch notifications
  const fetchNotifications = async (pageNum = 1) => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      params.append('page', pageNum);
      params.append('limit', 10);

      if (filters.type) params.append('type', filters.type);
      if (filters.isRead !== null) params.append('isRead', filters.isRead);

      const response = await apiClient.get(`/notifications?${params.toString()}`);

      if (response.data.success) {
        setNotifications(response.data.data);
        setPage(response.data.pagination.page);
        setTotalPages(response.data.pagination.pages);
        logger.info('Notifications fetched successfully');
      }
    } catch (err) {
      logger.error('Failed to fetch notifications', err);
      setError(err.response?.data?.error || 'Failed to fetch notifications');
    } finally {
      setLoading(false);
    }
  };

  // Initial load and refetch when filters change
  useEffect(() => {
    fetchNotifications(1);
    fetchUnreadCount();
  }, [filters]);

  // Handle page change
  const handlePageChange = (newPage) => {
    fetchNotifications(newPage);
  };

  // Handle filter change
  const handleFilterChange = (filterKey, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterKey]: value,
    }));
    setPage(1);
  };

  // Mark notification as read
  const handleMarkRead = async (notificationId) => {
    try {
      const response = await apiClient.patch(`/notifications/${notificationId}/read`);

      if (response.data.success) {
        setSuccessMessage('Notification marked as read');
        fetchNotifications(page);
        fetchUnreadCount();
        setTimeout(() => setSuccessMessage(null), 3000);
      }
    } catch (err) {
      logger.error('Failed to mark notification as read', err);
      setError('Failed to mark notification as read');
    }
  };

  // Mark all as read
  const handleMarkAllAsRead = async () => {
    try {
      const response = await apiClient.patch('/notifications/read-all');

      if (response.data.success) {
        setSuccessMessage(response.data.message);
        fetchNotifications(page);
        fetchUnreadCount();
        setTimeout(() => setSuccessMessage(null), 3000);
      }
    } catch (err) {
      logger.error('Failed to mark all as read', err);
      setError('Failed to mark all notifications as read');
    }
  };

  // Delete notification
  const handleDelete = async (notificationId) => {
    try {
      // Delete endpoint (if available in backend)
      logger.info('Delete notification:', notificationId);
      // Placeholder for delete functionality
    } catch (err) {
      logger.error('Failed to delete notification', err);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box mb={4}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          Notifications Dashboard
        </Typography>

        {/* Unread Count */}
        <Stack direction="row" spacing={2} alignItems="center" mb={3}>
          <Paper sx={{ p: 2, bgcolor: '#E3F2FD' }}>
            <Box display="flex" alignItems="center" gap={2}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Unread:
              </Typography>
              <Chip
                label={unreadCount}
                color="primary"
                sx={{ fontSize: '1.1rem', fontWeight: 700, minWidth: 50 }}
              />
            </Box>
          </Paper>

          {unreadCount > 0 && (
            <Button
              variant="contained"
              startIcon={<MarkEmailReadIcon />}
              onClick={handleMarkAllAsRead}
            >
              Mark All as Read
            </Button>
          )}
        </Stack>
      </Box>

      {/* Success Message */}
      {successMessage && <Alert severity="success" sx={{ mb: 2 }}>{successMessage}</Alert>}

      {/* Notifications List */}
      <NotificationList
        notifications={notifications}
        loading={loading}
        error={error}
        page={page}
        totalPages={totalPages}
        filters={filters}
        onPageChange={handlePageChange}
        onFilterChange={handleFilterChange}
        onMarkRead={handleMarkRead}
        onDelete={handleDelete}
      />
    </Container>
  );
}

export default DashboardPage;
