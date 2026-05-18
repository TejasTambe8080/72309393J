/**
 * API Client
 * Axios instance with interceptors for authentication and error handling
 */

import axios from 'axios';
import logger from '../utils/logger';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

/**
 * Create Axios instance
 */
const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request interceptor - add auth token
 */
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    logger.debug(`${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    logger.error('Request interceptor error', error);
    return Promise.reject(error);
  }
);

/**
 * Response interceptor - handle errors
 */
apiClient.interceptors.response.use(
  (response) => {
    logger.debug(`Response: ${response.status} ${response.statusText}`);
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      logger.warn('Unauthorized - clearing token');
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }

    if (error.response?.status === 500) {
      logger.error('Server error', error.response?.data);
    }

    return Promise.reject(error);
  }
);

export default apiClient;
