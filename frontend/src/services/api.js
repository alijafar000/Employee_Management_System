const apiBaseUrl = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export const api = async (path, options = {}) => {
  const token = localStorage.getItem("ems_token");

  let response;
  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error("Network error. Please check your connection.");
  }

  // Handle empty responses (204, DELETE)
  const text = await response.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { message: text };
  }

  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }

  return data;
};
