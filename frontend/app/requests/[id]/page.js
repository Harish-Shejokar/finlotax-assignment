"use client";
// Details page. The folder name [id] makes this a DYNAMIC route:
// /requests/3 and /requests/57 both use this file, and useParams() gives us the number from the URL.
import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import DetailItem from "@/components/DetailItem";
import Badge from "@/components/Badge";
import Alert from "@/components/Alert";
import Spinner from "@/components/Spinner";
import { apiRequest } from "@/lib/api";
import { card, primaryButton, secondaryButton } from "@/lib/styles";

export default function RequestDetailsPage() {
  const { id } = useParams(); // for /requests/3 this is "3"

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Runs when the page opens (and again if the id in the URL changes)
  useEffect(() => {
    async function loadRequest() {
      try {
        const data = await apiRequest(`/api/requests/${id}`);
        setRequest(data);
      } catch (err) {
        setError(err.message); // e.g. "Request not found"
      } finally {
        setLoading(false);
      }
    }

    loadRequest();
  }, [id]);

  return (
    <div>
      <PageHeader title={`Request #${id}`} subtitle="Full details of this service request">
        <div className="flex gap-2">
          <Link href="/requests" className={secondaryButton}>
            ← Back
          </Link>
          {request && (
            <Link href={`/requests/${id}/edit`} className={primaryButton}>
              Edit
            </Link>
          )}
        </div>
      </PageHeader>

      {loading && <Spinner text="Loading request..." />}
      {error && <Alert type="error" message={error} />}

      {request && (
        <div className={`${card} space-y-6 p-6`}>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <DetailItem label="Client Name">{request.client_name}</DetailItem>
            <DetailItem label="Email Address">{request.email}</DetailItem>
            <DetailItem label="Company Name">{request.company_name}</DetailItem>
            <DetailItem label="Service Type">{request.service_type}</DetailItem>
            <DetailItem label="Priority"><Badge value={request.priority} /></DetailItem>
            <DetailItem label="Status"><Badge value={request.status} /></DetailItem>
            <DetailItem label="Due Date">{request.due_date}</DetailItem>
            <DetailItem label="Created">{request.created_at}</DetailItem>
          </div>

          <DetailItem label="Description">
            {request.description || <span className="text-slate-400">No description</span>}
          </DetailItem>
        </div>
      )}
    </div>
  );
}
