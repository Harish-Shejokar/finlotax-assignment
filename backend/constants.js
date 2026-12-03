// Allowed values. These match the ENUMs in database/schema.sql.
const SERVICE_TYPES = ['Bookkeeping', 'Payroll', 'Tax Filing', 'CFO Advisory', 'Business Incorporation'];
const PRIORITIES = ['Low', 'Medium', 'High'];
const STATUSES = ['Pending', 'In Progress', 'Completed'];

module.exports = { SERVICE_TYPES, PRIORITIES, STATUSES };
