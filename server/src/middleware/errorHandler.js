import config from '../config/config.js';

// Safe dynamic or optional check for Sentry node client to avoid start crashes
let SentryInstance = null;
try {
  // If Sentry is initialized or loaded in the future
} catch (error) {
  // Safe mock fallback
}

/**
 * Global centralized Express error handler middleware
 */
const errorHandler = (err, req, res, next) => {
  // 1. First log the error to Sentry with context info
  try {
    const userContext = req.user || req.clinicOwner || req.admin || req.doctor || null;
    const requestUrl = req.originalUrl;
    
    console.error(`[SENTRY LOGGER] captureException: ${err.message} | URL: ${requestUrl} | User ID: ${userContext ? userContext._id : 'Anonymous'}`);
    
    if (SentryInstance && typeof SentryInstance.captureException === 'function') {
      SentryInstance.captureException(err, {
        user: userContext ? { id: userContext._id, role: userContext.role } : undefined,
        extra: {
          url: requestUrl,
          method: req.method,
          body: req.body,
        },
      });
    }
  } catch (sentryError) {
    console.error('[SENTRY ERROR] Logging failed:', sentryError.message);
  }

  // 2. Identify error characteristics and map status & codes
  let statusCode = err.statusCode || 500;
  let code = err.code || 'INTERNAL_SERVER_ERROR';
  let message = err.message || 'An internal platform error occurred.';
  let errors = undefined;

  // A. Mongoose ValidationError
  if (err.name === 'ValidationError' && err.errors) {
    statusCode = 400;
    code = 'VALIDATION_ERROR';
    message = 'Data validation failed. Please check your fields.';
    errors = Object.keys(err.errors).map((key) => ({
      field: key,
      message: err.errors[key].message,
    }));
  }

  // B. Mongoose CastError (Invalid ObjectIds)
  else if (err.name === 'CastError') {
    statusCode = 400;
    code = 'INVALID_ID';
    message = `Invalid format for field '${err.path}': '${err.value}'.`;
  }

  // C. JWT JsonWebTokenError
  else if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    code = 'INVALID_TOKEN';
    message = 'Authentication token is invalid or has been tampered with.';
  }

  // D. JWT TokenExpiredError
  else if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    code = 'ACCESS_TOKEN_EXPIRED';
    message = 'Authentication token has expired. Please refresh.';
  }

  // 3. Assemble and return final response payload
  const isDev = config.nodeEnv === 'development';
  res.status(statusCode).json({
    success: false,
    code,
    message: statusCode === 500 && !isDev ? 'An unexpected internal server error occurred.' : message,
    errors,
    stack: isDev ? err.stack : undefined,
  });
};

export default errorHandler;
export { errorHandler };
