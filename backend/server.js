// Entry point of the backend. Start it with: npm start
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');
const routes = require('./routes');
const { notFound, errorHandler } = require('./utils/errorHandler');

const app = express();

app.use(cors());          // lets the frontend (port 3000) call this backend (port 5000)
app.use(express.json());  // lets us read JSON sent in request bodies

// Simple test route: checks that the server and database both work.
app.get('/api/health', async (req, res) => {
  try {
    await db.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Every URL starting with /api is handed over to routes/index.js,
// which sends it on to the right route file (requests, dashboard, ...).
app.use('/api', routes);

// These two MUST come after all routes:
app.use(notFound);      // no route matched -> 404 JSON
app.use(errorHandler);  // any error passed with next(error) ends up here

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
