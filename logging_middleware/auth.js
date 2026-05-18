const axios = require('axios');
const config = require('./config');

// In-memory token cache
let cachedToken = null;
let tokenExpiryTime = null;

/**
 * Fetch and cache authentication token
 * @returns {Promise<string>} Bearer token
 */
async function getAuthToken() {
  try {
    // Return cached token if still valid
    if (cachedToken && tokenExpiryTime > Date.now()) {
      return cachedToken;
    }

    const tokenUrl = `${config.api.baseURL}${config.auth.tokenEndpoint}`;
    
    const response = await axios.post(
      tokenUrl,
      {
        username: config.auth.username,
        password: config.auth.password,
      },
      {
        timeout: config.api.timeout,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    // Cache token with expiry time
    cachedToken = response.data.token;
    tokenExpiryTime = Date.now() + config.auth.tokenCacheDuration;

    return cachedToken;
  } catch (error) {
    console.error('Failed to get auth token:', error.message);
    throw new Error('Authentication failed');
  }
}

/**
 * Clear cached token
 */
function clearTokenCache() {
  cachedToken = null;
  tokenExpiryTime = null;
}

module.exports = {
  getAuthToken,
  clearTokenCache,
};
