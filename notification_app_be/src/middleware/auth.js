/**
 * Authentication Middleware
 * JWT token validation and generation
 */

const jwt = require('jsonwebtoken');
const logger = require('../utils/logger');

const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key_here';
const JWT_EXPIRE = '7d';

/**
 * Generate JWT token
 */
const generateToken = (userId) => {
  try {
    const token = jwt.sign(
      { userId, iat: Math.floor(Date.now() / 1000) },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRE }
    );
    return token;
  } catch (error) {
    logger.error(error, 'Error generating token');
    throw error;
  }
};

/**
 * Auth middleware - requires valid token
 */
const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: 'No token provided',
      });
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;

    logger.debug({ userId: decoded.userId }, 'Auth middleware: token valid');
    next();
  } catch (error) {
    logger.warn(error, 'Auth middleware: invalid token');
    res.status(401).json({
      success: false,
      error: 'Invalid or expired token',
    });
  }
};

/**
 * Optional auth middleware - doesn't require token
 */
const optionalAuthMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      const decoded = jwt.verify(token, JWT_SECRET);
      req.userId = decoded.userId;
      logger.debug({ userId: decoded.userId }, 'Optional auth: token valid');
    }
    next();
  } catch (error) {
    logger.debug(error, 'Optional auth: no valid token, continuing');
    next();
  }
};

module.exports = {
  authMiddleware,
  optionalAuthMiddleware,
  generateToken,
};
