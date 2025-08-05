import { BACKEND_URL } from "./constants.js";

async function request(path, options = {}) {
  const response = await fetch(`${BACKEND_URL}${path}`, options);
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Backend error: ${response.status}${detail ? ` - ${detail}` : ""}`);
  }
  return response.json();
}

export const backend = {
  get(path, query = {}) {
    return request(`${path}?${new URLSearchParams(query)}`);
  },
  post(path, body) {
    return request(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  },
};
