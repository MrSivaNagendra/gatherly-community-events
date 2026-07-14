const ApiError = require('../utils/ApiError');
function notFound(req, _res, next) { next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`)); }
function errorHandler(err, _req, res, _next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';
  if (err.name === 'ValidationError') { statusCode = 400; message = Object.values(err.errors).map((e) => e.message).join(', '); }
  if (err.code === 11000) { statusCode = 409; message = 'A record with these details already exists'; }
  if (err.name === 'CastError') { statusCode = 400; message = 'Invalid resource identifier'; }
  res.status(statusCode).json({ success: false, message, ...(err.details && { details: err.details }), ...(process.env.NODE_ENV === 'development' && { stack: err.stack }) });
}
module.exports = { notFound, errorHandler };
