// One "label: value" pair on the details page.
export default function DetailItem({ label, children }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
      <div className="mt-1 text-slate-800">{children}</div>
    </div>
  );
}
