// REPOSITORY: the only place that talks to MySQL.
// It has SQL and nothing else: no validation, no rules, no req/res.
const db = require('../db');

// Save a new request and return its new id.
async function create(data) {
  const sql = `INSERT INTO service_requests
    (client_name, email, company_name, service_type, description, priority, status, due_date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
  // Each ? is filled by this array in the same order (parameterized query)
  const values = [
    data.client_name,
    data.email,
    data.company_name,
    data.service_type,
    data.description,
    data.priority,
    data.status,
    data.due_date,
  ];
  const [result] = await db.query(sql, values);
  return result.insertId;
}

// Get requests, newest first. "filters" is optional: { search, status, service_type }.
// We build the WHERE part step by step. Every user value goes into the "values" list
// and is written as ? in the SQL, so it is always a parameterized query.
async function findAll(filters = {}) {
  const conditions = [];
  const values = [];

  if (filters.search) {
    // LIKE '%acme%' = "contains acme". We search both the client name and the company name.
    conditions.push('(client_name LIKE ? OR company_name LIKE ?)');
    values.push('%' + filters.search + '%', '%' + filters.search + '%');
  }
  if (filters.status) {
    conditions.push('status = ?');
    values.push(filters.status);
  }
  if (filters.service_type) {
    conditions.push('service_type = ?');
    values.push(filters.service_type);
  }

  let sql = 'SELECT * FROM service_requests';
  if (conditions.length > 0) {
    sql += ' WHERE ' + conditions.join(' AND ');
  }
  sql += ' ORDER BY id DESC';

  const [rows] = await db.query(sql, values);
  return rows;
}

// Count the requests for each status, e.g. [{ status: 'Pending', total: 3 }, ...]
// GROUP BY puts rows with the same status in one group, COUNT(*) counts the rows in each group.
async function countByStatus() {
  const [rows] = await db.query('SELECT status, COUNT(*) AS total FROM service_requests GROUP BY status');
  return rows;
}

// Get one request by id. Returns the row, or undefined if there is none.
async function findById(id) {
  const [rows] = await db.query('SELECT * FROM service_requests WHERE id = ?', [id]);
  return rows[0];
}


// Replace all the fields of one request.
async function update(id, data) {
  const sql = `UPDATE service_requests
    SET client_name = ?, email = ?, company_name = ?, service_type = ?,
        description = ?, priority = ?, status = ?, due_date = ?
    WHERE id = ?`;
  const values = [
    data.client_name,
    data.email,
    data.company_name,
    data.service_type,
    data.description,
    data.priority,
    data.status,
    data.due_date,
    id,
  ];
  await db.query(sql, values);
}

// Delete one request.
async function remove(id) {
  await db.query('DELETE FROM service_requests WHERE id = ?', [id]);
}

async function countHighPriority() {
  const [rows] = await db.query("SELECT COUNT(*) AS total FROM service_requests WHERE priority = 'High'");
  return rows[0].total;
}

module.exports = { create, findAll, findById, update, remove, countByStatus, countHighPriority };
