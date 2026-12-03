// Shows a list of requests as a table. It only displays what it receives (props).
// It does not call the API itself. When the user clicks something it tells the page:
//   onStatusChange(request, newStatus)  and  onDelete(request)
import Link from "next/link";
import Badge, { badgeColors } from "./Badge";
import { STATUSES } from "@/lib/constants";
import { card, dangerButton } from "@/lib/styles";

// hasFilters = true when the list is empty because of the search/filters (not because there is no data at all)
export default function RequestTable({ requests, onStatusChange, onDelete, hasFilters = false }) {
  // Nothing to show
  if (requests.length === 0) {
    return (
      <div className={`${card} px-6 py-16 text-center`}>
        {hasFilters ? (
          <>
            <p className="font-medium text-slate-700">No requests match your search</p>
            <p className="mt-1 text-sm text-slate-500">Try a different search or click Clear.</p>
          </>
        ) : (
          <>
            <p className="font-medium text-slate-700">No service requests yet</p>
            <p className="mt-1 text-sm text-slate-500">Click "+ Add New Request" to create the first one.</p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className={`${card} overflow-hidden`}>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">Request ID</th>
              <th className="px-4 py-3 font-medium">Client Name</th>
              <th className="px-4 py-3 font-medium">Company Name</th>
              <th className="px-4 py-3 font-medium">Service Type</th>
              <th className="px-4 py-3 font-medium">Priority</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Due Date</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {/* One <tr> for each request. "key" helps React track each row. */}
            {requests.map((request) => (
              <tr key={request.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-500">#{request.id}</td>
                <td className="px-4 py-3">
                  <p className="font-medium text-slate-800">{request.client_name}</p>
                  <p className="text-xs text-slate-500">{request.email}</p>
                </td>
                <td className="px-4 py-3">{request.company_name}</td>
                <td className="px-4 py-3">{request.service_type}</td>
                <td className="px-4 py-3"><Badge value={request.priority} /></td>
                <td className="px-4 py-3">
                  {/* A dropdown colored like the status. Choosing a value tells the page to update it. */}
                  <select
                    value={request.status}
                    onChange={(e) => onStatusChange(request, e.target.value)}
                    className={`cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium ${badgeColors[request.status]}`}
                  >
                    {STATUSES.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </td>
                <td className="whitespace-nowrap px-4 py-3">{request.due_date}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Link href={`/requests/${request.id}`} className="text-xs font-medium text-blue-600 hover:underline">
                      View
                    </Link>
                    <Link href={`/requests/${request.id}/edit`} className="text-xs font-medium text-blue-600 hover:underline">
                      Edit
                    </Link>
                    <button onClick={() => onDelete(request)} className={dangerButton}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
