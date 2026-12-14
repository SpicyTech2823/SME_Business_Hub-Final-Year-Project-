const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/auth`;

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      credentials: "include",
      headers: {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error("Could not reach the server. Check that the backend is running.");
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "The request failed. Please try again.");
  return data;
}

export const registerUser = (userData) => request("/register", {
  method: "POST",
  body: JSON.stringify(userData),
});

export const loginUser = (credentials) => request("/login", {
  method: "POST",
  body: JSON.stringify(credentials),
});

export const logoutUser = () => request("/logout", { method: "POST" });

export const getCurrentUser = () => request("/me");
