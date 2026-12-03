// SERVICE: the logic. Defaults, validation, business rules.
// It does not know about req/res (HTTP) and it has no SQL. It uses the repository for data.
const requestRepository = require('../repositories/requestRepository');
const AppError = require('../utils/AppError');
const { isEmpty, isValidEmail, isValidDate, isPositiveInteger } = require('../utils/validators');
const { SERVICE_TYPES, PRIORITIES, STATUSES } = require('../constants');

// Checks the data sent by the user. Returns a list of error messages.
// An empty list means the data is valid.
function validateRequest(data) {
  const errors = [];

  if (isEmpty(data.client_name)) {
    errors.push('Client name is required');
  }
  if (!isValidEmail(data.email)) {
    errors.push('A valid email is required');
  }
  if (isEmpty(data.company_name)) {
    errors.push('Company name is required');
  }
  if (!SERVICE_TYPES.includes(data.service_type)) {
    errors.push('Service type must be one of: ' + SERVICE_TYPES.join(', '));
  }
  if (!PRIORITIES.includes(data.priority)) {
    errors.push('Priority must be Low, Medium or High');
  }
  if (!STATUSES.includes(data.status)) {
    errors.push('Status must be Pending, In Progress or Completed');
  }
  // description is optional, but if it is there it must not be too long
  if (typeof data.description === 'string' && data.description.length > 400) {
    errors.push('Description must be 400 characters or less');
  }
  if (!isValidDate(data.due_date)) {
    errors.push('Due date is required (format YYYY-MM-DD)');
  }

  return errors;
}

async function createRequest(body) {
  // 1. Defaults: if priority/status are missing, use the same defaults as the database
  const data = {
    ...body,
    priority: body.priority || 'Medium',
    status: body.status || 'Pending',
  };

  // 2. Validate. If something is wrong, throw -> the error handler turns it into a 400 response.
  const errors = validateRequest(data);
  if (errors.length > 0) {
    throw new AppError('Validation failed', 400, errors);
  }

  // 3. Clean the data and save it
  const id = await requestRepository.create(cleanData(data));

  // 4. Return the saved row (so the client gets the new id, created_at, ...)
  return requestRepository.findById(id);
}

// Keeps only the fields we store and trims the text. Used by both create and update.
function cleanData(data) {
  return {
    client_name: data.client_name.trim(),
    email: data.email.trim(),
    company_name: data.company_name.trim(),
    service_type: data.service_type,
    description: data.description || null,
    priority: data.priority,
    status: data.status,
    due_date: data.due_date,
  };
}

// The id comes from the URL (/api/requests/abc), so it must be checked. Returns it as a number.
function checkId(id) {
  if (!isPositiveInteger(id)) {
    throw new AppError('Invalid request id', 400);
  }
  return Number(id);
}

// Finds the request or throws 404. Used before update and delete.
async function getRequestOrFail(id) {
  const request = await requestRepository.findById(id);
  if (!request) {
    throw new AppError('Request not found', 404);
  }
  return request;
}

async function getRequestById(idFromUrl) {
  const id = checkId(idFromUrl);
  return getRequestOrFail(id); // returns the request, or throws 404
}

async function updateRequest(idFromUrl, body) {
  const id = checkId(idFromUrl);
  await getRequestOrFail(id); // 404 if it does not exist

  // For an update the client must send all fields (no defaults), so we validate as they are
  const errors = validateRequest(body);
  if (errors.length > 0) {
    throw new AppError('Validation failed', 400, errors);
  }

  await requestRepository.update(id, cleanData(body));
  return requestRepository.findById(id);
}

async function deleteRequest(idFromUrl) {
  const id = checkId(idFromUrl);
  await getRequestOrFail(id); // 404 if it does not exist
  await requestRepository.remove(id);
}

// "query" comes from the URL: /api/requests?search=acme&status=Pending&service_type=Payroll
// All three are optional. We check them, then pass them to the repository.
async function getAllRequests(query) {
  const filters = {
    search: typeof query.search === 'string' ? query.search.trim() : '',
    status: query.status || '',
    service_type: query.service_type || '',
  };

  // A wrong value (like status=abc) is a mistake by the caller -> 400
  if (filters.status && !STATUSES.includes(filters.status)) {
    throw new AppError('Invalid status filter', 400);
  }
  if (filters.service_type && !SERVICE_TYPES.includes(filters.service_type)) {
    throw new AppError('Invalid service type filter', 400);
  }

  return requestRepository.findAll(filters);
}

module.exports = { createRequest, getAllRequests, getRequestById, updateRequest, deleteRequest };
