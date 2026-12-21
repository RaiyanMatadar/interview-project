export function createHttpError(statusCode, message, fieldErrors = null) {
  const error = new Error(message);
  error.statusCode = statusCode;
  if (fieldErrors && Object.keys(fieldErrors).length > 0) {
    error.errors = fieldErrors;
  }
  return error;
}

const DB_CONNECTION_ERRORS = new Set([
  'MongoNetworkError',
  'MongoServerSelectionError',
  'MongooseServerSelectionError',
  'MongoNotConnectedError',
  'MongoTopologyClosedError',
]);

function isDatabaseError(error) {
  if (DB_CONNECTION_ERRORS.has(error.name)) {
    return true;
  }
  const message = error.message || '';
  return message.includes('Client must be connected') || message.includes('buffering timed out');
}

export function errorHandler(error, _req, res, _next) {
  // Invalid JSON syntax sent in the request body
  if (error.type === 'entity.parse.failed' || (error instanceof SyntaxError && error.status === 400)) {
    return res.status(400).json({ message: 'Malformed JSON in request body' });
  }

  // Known HTTP errors created by our routes or controllers
  if (error.statusCode) {
    const responseBody = { message: error.message };
    if (error.errors) {
      responseBody.errors = error.errors;
    }
    return res.status(error.statusCode).json(responseBody);
  }

  // Mongoose schema validation errors
  if (error.name === 'ValidationError') {
    const fieldErrors = {};
    for (const [field, detail] of Object.entries(error.errors || {})) {
      fieldErrors[field] = detail.message;
    }
    return res.status(400).json({
      message: 'Validation failed',
      errors: fieldErrors,
    });
  }

  // Mongoose type conversion errors (e.g. invalid ID or field type)
  if (error.name === 'CastError') {
    if (error.path === '_id') {
      return res.status(400).json({ message: 'Invalid user ID' });
    }
    return res.status(400).json({
      message: 'Validation failed',
      errors: { [error.path]: `Invalid ${error.path}` },
    });
  }

  // MongoDB duplicate unique field error (code 11000)
  if (error.code === 11000) {
    const duplicateFields = Object.keys(error.keyPattern || {});
    const field = duplicateFields[0] || 'email';
    const message = field === 'email' ? 'Email already exists' : `${field} already exists`;
    return res.status(409).json({
      message,
      errors: { [field]: 'This email is already registered' },
    });
  }

  // Database connection lost during a request
  if (isDatabaseError(error)) {
    return res.status(503).json({
      message: 'Database unavailable. Please try again later.',
    });
  }

  // Unexpected errors: log on the server, never expose stack traces to clients
  console.error('Unexpected server error:', error);
  return res.status(500).json({ message: 'Internal server error' });
}
