"use client";
// Requests page ("/requests"): loads requests (with search + filters), shows them in a table,
// and handles delete + status change.
import { useState, useEffect } from "react";
import Link from "next/link";
import RequestTable from "@/components/RequestTable";
import FilterBar from "@/components/FilterBar";
import Alert from "@/components/Alert";
import Toast from "@/components/Toast";
import Spinner from "@/components/Spinner";
import PageHeader from "@/components/PageHeader";
import { apiRequest } from "@/lib/api";
import { primaryButton } from "@/lib/styles";

const noFilters = { search: "", status: "", service_type: "" };

export default function RequestsPage() {
  const [requests, setRequests] = useState([]);  // the data from the backend
  const [filters, setFilters] = useState(noFilters); // what the user chose in the filter bar
  const [loading, setLoading] = useState(true);  // true while waiting for the list
  const [error, setError] = useState("");        // error while LOADING the list
  const [notice, setNotice] = useState(null);    // result of an action, shown as a toast: { type, text }

  // Runs when the page opens AND every time "filters" changes.
  useEffect(() => {
    let ignore = false; // protects against a slow old answer arriving after a newer one

    async function loadRequests() {
      setLoading(true);
      setError("");

      // Build "?search=acme&status=Pending". Empty filters are left out.
      const params = new URLSearchParams();
      if (filters.search) params.set("search", filters.search);
      if (filters.status) params.set("status", filters.status);
      if (filters.service_type) params.set("service_type", filters.service_type);
      const queryString = params.toString();

      try {
        const data = await apiRequest("/api/requests" + (queryString ? "?" + queryString : ""));
        if (!ignore) setRequests(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadRequests();

    // React runs this before the next run of the effect: it marks the old request as outdated
    return () => {
      ignore = true;
    };
  }, [filters]);

  // Called by the table when the admin picks a new status
  async function handleStatusChange(request, newStatus) {
    setNotice(null);
    try {
      // PUT needs all the fields, so we send the whole request with only the status changed
      const updated = await apiRequest(`/api/requests/${request.id}`, {
        method: "PUT",
        body: { ...request, status: newStatus },
      });
      // Replace the old row with the updated one, keep the others as they are
      setRequests(requests.map((r) => (r.id === updated.id ? updated : r)));
      setNotice({ type: "success", text: `Request #${updated.id} is now ${updated.status}` });
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    }
  }

  // Called by the table when the admin clicks Delete
  async function handleDelete(request) {
    // confirm() shows the browser's OK / Cancel box. Cancel = stop here.
    const sure = window.confirm(`Delete request #${request.id} for ${request.client_name}? This cannot be undone.`);
    if (!sure) return;

    setNotice(null);
    try {
      await apiRequest(`/api/requests/${request.id}`, { method: "DELETE" });
      // Remove it from the screen without reloading: keep every request except this one
      setRequests(requests.filter((r) => r.id !== request.id));
      setNotice({ type: "success", text: `Request #${request.id} deleted` });
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    }
  }

  const hasFilters = filters.search || filters.status || filters.service_type;

  return (
    <div>
      <PageHeader
        title="Service Requests"
        subtitle={loading ? "Loading..." : `${requests.length} request${requests.length === 1 ? "" : "s"} ${hasFilters ? "found" : "in total"}`}
      >
        <Link href="/requests/new" className={primaryButton}>
          + Add New Request
        </Link>
      </PageHeader>

      {/* A toast for the result of delete / status change. It removes itself. */}
      {notice && <Toast type={notice.type} message={notice.text} onClose={() => setNotice(null)} />}

      <FilterBar filters={filters} onChange={setFilters} />

      {/* Show exactly one of: spinner, error, or the table */}
      {loading && <Spinner text="Loading requests..." />}
      {error && <Alert type="error" message={error} />}
      {!loading && !error && (
        <RequestTable
          requests={requests}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
          hasFilters={Boolean(hasFilters)}
        />
      )}
    </div>
  );
}
