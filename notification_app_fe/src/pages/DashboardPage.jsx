/**
 * Dashboard Page
 * Main notification dashboard with list, filters, and pagination
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Box, Alert } from '@mui/material';
import apiClient from '../api/client';
import { useQuery } from '@tanstack/react-query';
import NotificationList from '../components/NotificationList';
import logger from '../utils/logger';

/**
 * DashboardPage Component
 */
export function DashboardPage() {
  const [page, setPage] = useState(1);
  const [filterType, setFilterType] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [error, setError] = useState(null);

  // Fetch unread count
  const { data: unreadData } = useQuery({
    queryKey: ['unreadCount'],
    queryFn: async () => {
      const response = await apiClient.get('/notifications/unread-count');
      return response.data.data.unreadCount;
    },
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  // Fetch notifications
  const {
    data: notificationsData,
    isLoading,
    error: queryError,
    refetch,
  } = useQuery({
    queryKey: ['notifications', page, filterType, filterStatus],
    queryFn: async () => {
      const params = {
        page,
        limit: 10,
      };

      if (filterType) {
        params.type = filterType;
      }

      if (filterStatus === 'read') {
        params.isRead = true;
      } else if (filterStatus === 'unread') {
        params.isRead = false;
      }

      const response = await apiClient.get('/notifications', { params });
      return response.data;
    },
  });

  // Handle query error
  useEffect(() => {
    if (queryError) {
      logger.error('Error fetching notifications');
      setError('Failed to fetch notifications');
    }
  }, [queryError]);

  /**
   * Handle mark as read
   */
  const handleMarkAsRead = useCallback(
    async (notificationId) => {
      try {
        logger.debug(`Marking notification ${notificationId} as read`);
        await apiClient.patch(`/notifications/${notificationId}/read`);
        refetch();
      } catch (error) {
        logger.error('Error marking notification as read');
        setError('Failed to mark notification as read');
      }
    },
    [refetch]
  );

  /**
   * Handle delete notification
   */
  const handleDelete = useCallback(
    async (notificationId) => {
      try {
        logger.debug(`Deleting notification ${notificationId}`);
        // TODO: Implement delete endpoint
        setError('Delete functionality coming soon');
      } catch (error) {
        logger.error('Error deleting notification');
        setError('Failed to delete notification');
      }
    },
    []
  );

  /**
   * Handle filter change
   */
  const handleFilterChange = useCallback((filters) => {
    if ('type' in filters) {
      setFilterType(filters.type);
      setPage(1);
    }
    if ('status' in filters) {
      setFilterStatus(filters.status);
      setPage(1);
    }
  }, []);

  /**
   * Handle page change
   */
  const handlePageChange = useCallback((newPage) => {
    setPage(newPage);
  }, []);

  return (
    <Box sx={{ py: 2 }}>
      {error && (
        <Alert
          severity="error"
          onClose={() => setError(null)}
          sx={{ mb: 2 }}
        >
          {error}
        </Alert>
      )}

      <NotificationList
        notifications={notificationsData?.data || []}
        page={notificationsData?.pagination.page || 1}
        pages={notificationsData?.pagination.pages || 1}
        onPageChange={handlePageChange}
        onFilterChange={handleFilterChange}
        loading={isLoading}
        onMarkAsRead={handleMarkAsRead}
        onDelete={handleDelete}
        unreadCount={unreadData || 0}
        filterType={filterType}
        filterStatus={filterStatus}
      />
    </Box>
  );
}

export default DashboardPage;
