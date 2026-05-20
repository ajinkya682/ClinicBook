class AppError extends Error {
  /**
   * Represents a known, expected operational error within the application.
   * @param {String} message Error explanation text
   * @param {Number} statusCode HTTP status code (default 500)
   * @param {String} code Standardized API error code tag (default INTERNAL_ERROR)
   */
  constructor(message, statusCode = 500, code = 'INTERNAL_ERROR') {
    super(message);
    
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true; // Mark as business logic rather than runtime crash
    
    Error.captureStackTrace(this, this.constructor);
  }
}

export default AppError;
export { AppError };
