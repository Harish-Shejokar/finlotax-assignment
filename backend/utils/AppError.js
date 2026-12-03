// An error that carries an HTTP status code.
// Anywhere in the code we can write:  throw new AppError('Not found', 404)
// and the error handler (utils/errorHandler.js) will send that status to the client.
class AppError extends Error {
  constructor(message, statusCode, errors = []) {
    super(message);
    this.statusCode = statusCode; // 400, 404, ...
    this.errors = errors;         // optional list of detailed messages
  }
}

module.exports = AppError;
