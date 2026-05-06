const defaultApiBaseUrl =
  typeof window !== "undefined"
    ? `${window.location.protocol}//${window.location.hostname}:8000`
    : "http://localhost:8000";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || defaultApiBaseUrl;

const getToken = () => localStorage.getItem("auth_token") || "";

const request = async (path, options = {}) => {
  const headers = {
    "Content-Type": "application/json",
    Authorization: getToken(),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message = typeof data === "object" ? data.message : data;
    throw new Error(message || "Request failed");
  }

  return data;
};

export const api = {
  login: (email, password) =>
    request("/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  signup: (name, email, password) =>
    request("/api/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    }),
  getUser: () => request("/api/user"),
  getAllProblems: () => request("/api/problem"),
  getProblem: (slug) => request(`/api/problem/${slug}`),
  runCode: (lang, code, input) =>
    request("/api/run", {
      method: "POST",
      body: JSON.stringify({ lang, code, input }),
    }),
  checkProblem: (slug, lang, code) =>
    request(`/api/check/${slug}`, {
      method: "POST",
      body: JSON.stringify({ lang, code }),
    }),
  getLeaderboard: () => request("/api/leader-board"),
  addProblem: (payload) =>
    request("/admin/problem", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
