"use client";
// Home page ("/") = Dashboard. Loads the counts from GET /api/dashboard.
import { useState, useEffect } from "react";
import Link from "next/link";
import StatCard from "@/components/StatCard";
import Alert from "@/components/Alert";
import Spinner from "@/components/Spinner";
import PageHeader from "@/components/PageHeader";
import { apiRequest } from "@/lib/api";
import { secondaryButton } from "@/lib/styles";

export default function DashboardPage() {
  const [counts, setCounts] = useState(null);   // null until the data arrives
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Runs once when the page opens (same pattern as the requests page)
  useEffect(() => {
    async function loadCounts() {
      try {
        const data = await apiRequest("/api/dashboard");
        setCounts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadCounts();
  }, []);

  return (
    <div>
      <PageHeader title="Dashboard" subtitle="A quick summary of all service requests">
        <Link href="/requests" className={secondaryButton}>
          View all requests →
        </Link>
      </PageHeader>

      {loading && <Spinner text="Loading dashboard..." />}
      {error && <Alert type="error" message={error} />}

      {counts && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <StatCard title="Total Requests" value={counts.total} color="blue" />
          <StatCard title="Pending" value={counts.pending} color="yellow" />
          <StatCard title="In Progress" value={counts.inProgress} color="purple" />
          <StatCard title="Completed" value={counts.completed} color="green" />
          <StatCard title="High Priority" value={counts.priority} color="red" />
        </div>
      )}
    </div>
  );
}
