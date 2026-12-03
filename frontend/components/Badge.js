// A small colored label, used for Priority in the table.
// badgeColors maps a value (like "High") to Tailwind color classes.
// It is exported so other components (like the status dropdown) can use the same colors.
export const badgeColors = {
  // priority
  Low: "bg-slate-100 text-slate-700",
  Medium: "bg-blue-100 text-blue-700",
  High: "bg-red-100 text-red-700",
  // status
  Pending: "bg-yellow-100 text-yellow-800",
  "In Progress": "bg-purple-100 text-purple-700",
  Completed: "bg-green-100 text-green-700",
};

export default function Badge({ value }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${badgeColors[value]}`}>
      {value}
    </span>
  );
}
