// SERVICE for the dashboard: turns the raw rows from the database into the 4 numbers we show.
const requestRepository = require('../repositories/requestRepository');

async function getDashboardCounts() {
  const rows = await requestRepository.countByStatus();
  // rows looks like: [{ status: 'Pending', total: 2 }, { status: 'Completed', total: 1 }]
  // A status with no requests is missing from the rows, so we start every count at 0.

  const counts = { total: 0, pending: 0, inProgress: 0, completed: 0, priority : 0 };

  for (const row of rows) {
    counts.total += row.total;
    if (row.status === 'Pending') counts.pending = row.total;
    if (row.status === 'In Progress') counts.inProgress = row.total;
    if (row.status === 'Completed') counts.completed = row.total;

    // to get high priority task
    counts.priority = await requestRepository.countHighPriority();
  }

  return counts;
}



module.exports = { getDashboardCounts };
