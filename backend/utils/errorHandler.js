// Runs when a URL matches no route -> JSON 404 (Express would send HTML otherwise).
function notFound(req, res) {
  res.status(404).json({ message: 'Route not found: ' + req.method + ' ' + req.originalUrl });
}

// The ONE place where every error becomes a response.
// Express knows this is an error handler because it has 4 parameters (err, req, res, next).
function errorHandler(err, req, res, next) {
  // Broken JSON in the request body, e.g. a missing quote
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Request body is not valid JSON' });
  }

  // Errors we threw on purpose with AppError (validation, not found, ...)
  if (err.statusCode) {
    return res.status(err.statusCode).json({ message: err.message, errors: err.errors });
  }

  // Anything else is our bug (or the database is down): log it, hide the details from the client.
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server' });
}

module.exports = { notFound, errorHandler };
