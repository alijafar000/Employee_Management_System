const apiBaseUrl = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export const api = async (path, options = {}) => {
  const token = localStorage.getItem("ems_token");
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request failed.");
  }

  return data;
};
