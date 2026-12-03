// Small reusable checks. Each one answers a yes/no question about a value.
// They know nothing about service requests: the RULES (which field is required) stay in the service.

// true if the value is not a string, or is empty / only spaces
function isEmpty(value) {
  return typeof value !== 'string' || value.trim() === '';
}

// true if it looks like name@domain.com
function isValidEmail(value) {
  return typeof value === 'string' && /^\S+@\S+\.\S+$/.test(value);
}

// true if it is written like 2026-12-31 and is a real date
function isValidDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !isNaN(new Date(value));
}

// true if it is a whole number of 1 or more (used for ids from the URL, which arrive as text)
function isPositiveInteger(value) {
  const number = Number(value);
  return Number.isInteger(number) && number >= 1;
}

module.exports = { isEmpty, isValidEmail, isValidDate, isPositiveInteger };
