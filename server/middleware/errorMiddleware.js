const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || (res.statusCode === 200 ? 500 : res.statusCode);
  const isProd = process.env.NODE_ENV === 'production';

  res.status(statusCode).json({
    // Don't leak internal error details (DB/driver messages) in production.
    message: statusCode >= 500 && isProd ? 'Internal Server Error' : err.message,
    stack: isProd ? null : err.stack,
  });
};

module.exports = { notFound, errorHandler };
