import axios from "axios";
import { getAuthToken, logout } from "./AuthService";

const PUBLIC_PATHS = ["/api/employees/register", "/api/employees/login"];

// Attach the Basic Auth header to every request except register/login.
// (Sending credentials to a public endpoint is unnecessary, and bad ones would be rejected.)
axios.interceptors.request.use((config) => {
  const token = getAuthToken();
  const isPublic = PUBLIC_PATHS.some((p) => config.url?.includes(p));

  if (token && !isPublic) {
    config.headers.Authorization = `Basic ${token}`;
  }
  return config;
});

// If the backend says 401 while we had a session, the credentials are no longer valid.
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && getAuthToken()) {
      logout();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
