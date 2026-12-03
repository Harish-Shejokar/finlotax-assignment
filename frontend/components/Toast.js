"use client";
// A small message that appears in the top-right corner and disappears by itself after a few seconds.
// type = "success" (green) or "error" (red). onClose is called when it should disappear.
import { useEffect } from "react";

export default function Toast({ type, message, onClose }) {
  // After 3.5 seconds ask the page to remove the toast.
  // The returned function cancels the timer if the toast changes or goes away earlier.
  useEffect(() => {
    const timer = setTimeout(onClose, 3500);
    return () => clearTimeout(timer);
  }, [message]); // restart the timer only when the message changes

  const colors = type === "success" ? "bg-green-600" : "bg-red-600";

  return (
    <div className={`fixed right-6 top-20 z-50 flex items-center gap-4 rounded-lg px-4 py-3 text-sm text-white shadow-lg ${colors}`}>
      <span>{message}</span>
      <button onClick={onClose} className="text-lg leading-none opacity-80 hover:opacity-100" aria-label="Close">
        ×
      </button>
    </div>
  );
}
