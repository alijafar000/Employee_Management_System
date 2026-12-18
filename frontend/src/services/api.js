const apiBaseUrl = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

const cache = new Map();
const CACHE_TTL = 5000;

export const clearApiCache = () => cache.clear();

export const api = async (path, options = {}, useCache = true) => {
  const method = (options.method || "GET").toUpperCase();
  const isGet = method === "GET";

  window.dispatchEvent(new Event("app:loading-start"));

  try {
    if (isGet && useCache) {
      const cached = cache.get(path);
      if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
        window.dispatchEvent(new Event("app:loading-stop"));
        return cached.data;
      }
    }

    const token = localStorage.getItem("ems_token");
    const response = await fetch(`${apiBaseUrl}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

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

    if (isGet && useCache) {
      cache.set(path, { data, timestamp: Date.now() });
    }

    return data;
  } catch (error) {
    throw error;
  } finally {
    window.dispatchEvent(new Event("app:loading-stop"));
  }
};
