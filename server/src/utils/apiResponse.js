export function sendSuccess(res, { statusCode = 200, message = 'Request completed', data = null } = {}) {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
}

export function sendError(
  res,
  { statusCode = 500, message = 'Internal server error', code = 'INTERNAL_ERROR', errors = [] } = {}
) {
  return res.status(statusCode).json({
    success: false,
    message,
    code,
    errors,
  });
}
