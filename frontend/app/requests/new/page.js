"use client";
// Page "/requests/new": shows the form and sends the data to the backend.
import { useState } from "react";
import Link from "next/link";
import RequestForm from "@/components/RequestForm";
import Alert from "@/components/Alert";
import PageHeader from "@/components/PageHeader";
import { apiRequest } from "@/lib/api";
import { secondaryButton } from "@/lib/styles";

export default function NewRequestPage() {
  const [submitting, setSubmitting] = useState(false); // true while waiting for the backend
  const [success, setSuccess] = useState("");          // success message
  const [error, setError] = useState(null);            // { message, details } or null
  const [formKey, setFormKey] = useState(0);           // changing this resets the form

  // The form calls this with the validated data
  async function handleCreate(formData) {
    setSubmitting(true);
    setSuccess("");
    setError(null);

    try {
      const created = await apiRequest("/api/requests", { method: "POST", body: formData });
      setSuccess(`Request #${created.id} created successfully`);
      setFormKey(formKey + 1); // new key = React builds a fresh, empty form
    } catch (err) {
      setError({ message: err.message, details: err.errors });
    } finally {
      setSubmitting(false); // runs after success OR error
    }
  }

  return (
    <div>
      <PageHeader title="New Service Request" subtitle="Fill in the details of the client's request">
        <Link href="/requests" className={secondaryButton}>
          ← Back to requests
        </Link>
      </PageHeader>

      {success && <Alert type="success" message={success} />}
      {error && <Alert type="error" message={error.message} details={error.details} />}

      <RequestForm key={formKey} onSubmit={handleCreate} buttonText="Create Request" submitting={submitting} />
    </div>
  );
}
