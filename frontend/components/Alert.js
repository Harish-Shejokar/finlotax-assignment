// A colored message box. type = "success" (green) or "error" (red).
// "details" is an optional list of extra lines (like the backend validation errors).
export default function Alert({ type, message, details = [] }) {
  const colors =
    type === "success"
      ? "border-green-200 bg-green-50 text-green-800"
      : "border-red-200 bg-red-50 text-red-800";

  return (
    <div className={`mb-4 rounded-lg border p-4 ${colors}`}>
      <p className="text-sm font-medium">{message}</p>
      {details.length > 0 && (
        <ul className="ml-5 mt-1 list-disc text-sm">
          {details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
