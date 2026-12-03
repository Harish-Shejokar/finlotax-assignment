"use client";
// "use client" = this component runs in the browser (it needs state and click/typing events).

// A reusable form. It only handles typing + validation.
// What happens on submit (calling the API) is decided by the page that uses it, through the onSubmit prop.
// Later we will reuse this same form for editing, by passing initialData.
import { useState } from "react";
import Link from "next/link";
import FormField from "./FormField";
import { SERVICE_TYPES, PRIORITIES, STATUSES } from "@/lib/constants";
import { inputStyle, primaryButton, secondaryButton, card } from "@/lib/styles";

const emptyForm = {
  client_name: "",
  email: "",
  company_name: "",
  service_type: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  due_date: "",
};

// Returns an object like { email: "A valid email is required" }. Empty object = no problems.
function validate(form) {
  const errors = {};

  if (form.client_name.trim() === "") errors.client_name = "Client name is required";
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "A valid email is required";
  if (form.company_name.trim() === "") errors.company_name = "Company name is required";
  if (form.service_type === "") errors.service_type = "Please choose a service type";
  if (form.due_date === "") errors.due_date = "Due date is required";
  if (form.description.length > 400) errors.description = "Description must be 400 characters or less";

  return errors;
}

export default function RequestForm({
  initialData = emptyForm,
  onSubmit,
  buttonText = "Save",
  submitting = false,
  cancelHref = "/requests", // where the Cancel button goes
}) {
  // State = data React remembers. When it changes, the screen updates.
  const [form, setForm] = useState(initialData); // what the user typed
  const [errors, setErrors] = useState({});      // validation messages

  // Runs on every keystroke. e.target.name tells us which field changed.
  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });    // copy the old form, replace only this field
    setErrors({ ...errors, [name]: "" });   // clear this field's error while the user fixes it
  }

  function handleSubmit(e) {
    e.preventDefault(); // stop the browser from reloading the page
    const foundErrors = validate(form);
    setErrors(foundErrors);

    // Only continue if there are no errors
    if (Object.keys(foundErrors).length === 0) {
      onSubmit(form);
    }
  }

  return (
    <form onSubmit={handleSubmit} className={`${card} space-y-5 p-6`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="Client Name" error={errors.client_name}>
          <input name="client_name" value={form.client_name} onChange={handleChange} className={inputStyle} />
        </FormField>

        <FormField label="Email Address" error={errors.email}>
          <input name="email" type="email" value={form.email} onChange={handleChange} className={inputStyle} />
        </FormField>

        <FormField label="Company Name" error={errors.company_name}>
          <input name="company_name" value={form.company_name} onChange={handleChange} className={inputStyle} />
        </FormField>

        <FormField label="Service Type" error={errors.service_type}>
          <select name="service_type" value={form.service_type} onChange={handleChange} className={inputStyle}>
            <option value="">-- Select --</option>
            {SERVICE_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </FormField>

        <FormField label="Priority">
          <select name="priority" value={form.priority} onChange={handleChange} className={inputStyle}>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </FormField>

        <FormField label="Status">
          <select name="status" value={form.status} onChange={handleChange} className={inputStyle}>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </FormField>

        <FormField label="Due Date" error={errors.due_date}>
          <input name="due_date" type="date" value={form.due_date} onChange={handleChange} className={inputStyle} />
        </FormField>
      </div>

      <FormField label="Description" error={errors.description}>
        <textarea name="description" rows="4" value={form.description} onChange={handleChange} className={inputStyle} />
      </FormField>

      <div className="flex gap-3 border-t border-slate-100 pt-5">
        <button type="submit" disabled={submitting} className={primaryButton}>
          {submitting ? "Saving..." : buttonText}
        </button>
        <Link href={cancelHref} className={secondaryButton}>
          Cancel
        </Link>
      </div>
    </form>
  );
}
