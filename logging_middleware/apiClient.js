const axios = require('axios');
const config = require('./config');
const auth = require('./auth');

/**
 * Create axios instance with retry logic
 */
function createApiClient() {
  const client = axios.create({
    baseURL: config.api.baseURL,
    timeout: config.api.timeout,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Add request interceptor to attach token
  client.interceptors.request.use(
    async (reqConfig) => {
      try {
        const token = await auth.getAuthToken();
        reqConfig.headers.Authorization = `Bearer ${token}`;
      } catch (error) {
        console.error('Failed to attach token:', error.message);
      }
      return reqConfig;
    },
    (error) => Promise.reject(error)
  );

  // Add response interceptor for retry logic
  client.interceptors.response.use(
    (response) => response,
    async (error) => {
      const config = error.config;

      // Skip retry for certain errors
      if (!config || error.response?.status === 401 || error.response?.status === 403) {
        return Promise.reject(error);
      }

      // Initialize retry count
      config.retryCount = config.retryCount || 0;

      // Check if we should retry
      if (config.retryCount < global.retryConfig?.maxRetries || 3) {
        config.retryCount++;
        const delay = (global.retryConfig?.retryDelay || 1000) * config.retryCount;
        await new Promise((resolve) => setTimeout(resolve, delay));
        return client(config);
      }

      return Promise.reject(error);
    }
  );

  return client;
}

// Export configured client
module.exports = createApiClient();
