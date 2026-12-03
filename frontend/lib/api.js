// One place that knows the backend address.
// Every page will call the backend through this helper instead of repeating fetch() code.
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Usage: const data = await apiRequest("/api/requests");
//        await apiRequest("/api/requests", { method: "POST", body: { ... } });
export async function apiRequest(path, { method = "GET", body } = {}) {
  let response;
  try {
    response = await fetch(API_URL + path, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (networkError) {
    // fetch itself failed: the backend is not running or not reachable
    throw new Error("Cannot reach the server. Please check that the backend is running.");
  }

  const data = await response.json();

  // If the backend answered with an error status (400, 404, 500...), throw so the page can show the message.
  // We also attach the detailed list from the backend (data.errors), if there is one.
  if (!response.ok) {
    const error = new Error(data.message || "Something went wrong");
    error.errors = data.errors || [];
    throw error;
  }

  return data;
}
