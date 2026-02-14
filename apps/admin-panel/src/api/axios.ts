import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: { "Content-Type": "application/json", Accept: "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const data = err.response?.data;
    if (typeof data === "string" && data.trim().startsWith("<")) {
      return Promise.reject(new Error("Server returned HTML instead of JSON. Is the API running on port 5000?"));
    }
    const msg = data?.message || err.message || "Request failed";
    return Promise.reject(new Error(msg));
  }
);

export default api;
