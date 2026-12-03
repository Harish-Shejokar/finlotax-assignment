// Creates one reusable connection pool to MySQL.
// Other files import this and call db.query(...) to run SQL.
const mysql = require('mysql2/promise');
require('dotenv').config();

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  // Return dates as plain text like "2026-12-31" instead of JavaScript Date objects.
  // Date objects get shifted by the timezone, which would show the wrong day.
  dateStrings: true,
});

module.exports = db;
