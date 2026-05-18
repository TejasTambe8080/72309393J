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
function DashboardPage({ onLogout }) {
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

  const studentName = localStorage.getItem('studentName') || 'Student';
  const studentRoll = localStorage.getItem('studentRoll') || 'CS2021001';
  const studentEmail = localStorage.getItem('studentEmail') || 'student@example.com';

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Premium Header Profile Panel */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 4,
          background: 'linear-gradient(135deg, #4f46e5 0%, #312e81 100%)',
          color: '#ffffff',
          boxShadow: '0 10px 30px -5px rgba(79, 70, 229, 0.3)',
          borderRadius: 5,
        }}
      >
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          spacing={3}
        >
          <Box display="flex" alignItems="center" gap={2}>
            <Avatar
              sx={{
                width: 64,
                height: 64,
                bgcolor: 'rgba(255, 255, 255, 0.2)',
                boxShadow: '0 0 10px rgba(255,255,255,0.1)',
              }}
            >
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#ffffff' }}>
                {studentName[0]}
              </Typography>
            </Avatar>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: '-0.02em', mb: 0.5 }}>
                Welcome, {studentName}!
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8, fontWeight: 400 }}>
                Roll No: <strong>{studentRoll}</strong> • {studentEmail}
              </Typography>
            </Box>
          </Box>
          <Button
            variant="outlined"
            onClick={onLogout}
            sx={{
              color: '#ffffff',
              borderColor: 'rgba(255, 255, 255, 0.4)',
              px: 3,
              py: 1,
              borderRadius: 3,
              fontWeight: 700,
              backdropFilter: 'blur(10px)',
              '&:hover': {
                borderColor: '#ffffff',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            Switch Profile
          </Button>
        </Stack>
      </Paper>

      {/* Main Panel Header */}
      <Box mb={4} display="flex" flexDirection={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} gap={2}>
        <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: '-0.03em', color: '#0f172a' }}>
          Notifications Dashboard
        </Typography>

        {/* Unread Count & Mark All Read */}
        <Stack direction="row" spacing={2} alignItems="center">
          <Paper elevation={0} sx={{ px: 2.5, py: 1.5, bgcolor: '#e0e7ff', border: '1px solid #c7d2fe' }}>
            <Box display="flex" alignItems="center" gap={1.5}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#3730a3' }}>
                Unread:
              </Typography>
              <Chip
                label={unreadCount}
                color="primary"
                sx={{ fontSize: '1rem', fontWeight: 800, minWidth: 40, bgcolor: '#4f46e5' }}
              />
            </Box>
          </Paper>

          {unreadCount > 0 && (
            <Button
              variant="contained"
              startIcon={<MarkEmailReadIcon />}
              onClick={handleMarkAllAsRead}
              sx={{
                bgcolor: '#4f46e5',
                px: 2.5,
                py: 1.5,
                boxShadow: '0 4px 14px 0 rgba(79, 70, 229, 0.2)',
                '&:hover': {
                  bgcolor: '#4338ca',
                },
              }}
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
