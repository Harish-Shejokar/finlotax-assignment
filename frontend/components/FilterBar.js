"use client";
// The search box and the two dropdowns above the table.
// It does not fetch anything. It tells the page what the user chose through onChange(newFilters).
//   filters = { search, status, service_type }
import { useState } from "react";
import { SERVICE_TYPES, STATUSES } from "@/lib/constants";
import { inputStyle, primaryButton, secondaryButton, card } from "@/lib/styles";

export default function FilterBar({ filters, onChange }) {
  // What is typed in the search box. It is sent to the page only when the user presses Enter / Search,
  // so we don't call the backend on every single keystroke.
  const [searchText, setSearchText] = useState(filters.search);

  function handleSearch(e) {
    e.preventDefault();
    onChange({ ...filters, search: searchText.trim() });
  }

  function handleClear() {
    setSearchText("");
    onChange({ search: "", status: "", service_type: "" });
  }

  // true if at least one filter is active (then we show the Clear button)
  const hasFilters = filters.search || filters.status || filters.service_type;

  return (
    <div className={`${card} mb-4 flex flex-wrap items-end gap-3 p-4`}>
      <form onSubmit={handleSearch} className="flex min-w-[240px] flex-1 gap-2">
        <input
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Search by client or company name"
          className={inputStyle}
        />
        <button type="submit" className={primaryButton}>
          Search
        </button>
      </form>

      {/* The dropdowns apply immediately when changed */}
      <select
        value={filters.status}
        onChange={(e) => onChange({ ...filters, status: e.target.value })}
        className={`${inputStyle} w-auto`}
      >
        <option value="">All statuses</option>
        {STATUSES.map((status) => (
          <option key={status} value={status}>{status}</option>
        ))}
      </select>

      <select
        value={filters.service_type}
        onChange={(e) => onChange({ ...filters, service_type: e.target.value })}
        className={`${inputStyle} w-auto`}
      >
        <option value="">All service types</option>
        {SERVICE_TYPES.map((type) => (
          <option key={type} value={type}>{type}</option>
        ))}
      </select>

      {hasFilters && (
        <button type="button" onClick={handleClear} className={secondaryButton}>
          Clear
        </button>
      )}
    </div>
  );
}
