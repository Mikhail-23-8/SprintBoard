const BASE = "/api/tasks";

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers }
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.error || "Something went wrong");
  return payload;
}

export const getTasks = (filters = {}) => {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => value && params.set(key, value));
  return request(`${BASE}?${params}`);
};
export const createTask = (task) => request(BASE, { method: "POST", body: JSON.stringify(task) });
export const updateTask = (id, task) => request(`${BASE}/${id}`, { method: "PATCH", body: JSON.stringify(task) });
export const deleteTask = (id) => request(`${BASE}/${id}`, { method: "DELETE" });
