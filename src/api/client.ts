import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    "X-App-Client": "PeopleFlow",
  },
});

api.interceptors.request.use((config) => {
  const session = localStorage.getItem("pf_session");

  if (session) {
    const data = JSON.parse(session);
    config.headers.Authorization = `Bearer ${data.accessToken}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      window.dispatchEvent(new CustomEvent("auth:expired"));
    }

    if (status === 403) {
      alert("You do not have permission for this action.");
    }

    if (status >= 500) {
      alert("Server error. Please try again later.");
    }

    return Promise.reject(error);
  }
);

export default api;