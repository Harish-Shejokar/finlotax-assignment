"use client";
// Edit page ("/requests/3/edit"). It loads the request, shows the SAME RequestForm we use for creating,
// but pre-filled, and saves with PUT.
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import RequestForm from "@/components/RequestForm";
import PageHeader from "@/components/PageHeader";
import Alert from "@/components/Alert";
import Spinner from "@/components/Spinner";
import { apiRequest } from "@/lib/api";

export default function EditRequestPage() {
  const { id } = useParams();
  const router = useRouter(); // lets us send the user to another page from code

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null); // { message, details } or null

  // Load the request to put its values in the form
  useEffect(() => {
    async function loadRequest() {
      try {
        const data = await apiRequest(`/api/requests/${id}`);
        setRequest(data);
      } catch (err) {
        setError({ message: err.message, details: [] });
      } finally {
        setLoading(false);
      }
    }

    loadRequest();
  }, [id]);

  // The form calls this with the validated data
  async function handleUpdate(formData) {
    setSubmitting(true);
    setError(null);

    try {
      await apiRequest(`/api/requests/${id}`, { method: "PUT", body: formData });
      router.push(`/requests/${id}`); // success: go to the details page
    } catch (err) {
      setError({ message: err.message, details: err.errors });
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageHeader title={`Edit Request #${id}`} subtitle="Change the details and save" />

      {loading && <Spinner text="Loading request..." />}
      {error && <Alert type="error" message={error.message} details={error.details} />}

      {/* The form only appears after the data has loaded, so it starts with the right values */}
      {request && (
        <RequestForm
          initialData={{
            client_name: request.client_name,
            email: request.email,
            company_name: request.company_name,
            service_type: request.service_type,
            description: request.description || "", // the database gives null when empty
            priority: request.priority,
            status: request.status,
            due_date: request.due_date,
          }}
          onSubmit={handleUpdate}
          buttonText="Save Changes"
          submitting={submitting}
          cancelHref={`/requests/${id}`}
        />
      )}
    </div>
  );
}
