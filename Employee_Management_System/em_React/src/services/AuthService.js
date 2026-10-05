import axios from "axios";

const AUTH_BASE_URL = "http://localhost:8080/api/employees";
const TOKEN_KEY = "authToken";

// --- API calls (public endpoints) ---
export const registerUser = (user) => axios.post(`${AUTH_BASE_URL}/register`, user);
export const loginUser = (credentials) => axios.post(`${AUTH_BASE_URL}/login`, credentials);

// --- Session helpers ---
// The backend uses HTTP Basic Auth, so we keep "email:password" (base64) for the tab's lifetime
// and attach it to every protected request (see axiosConfig.js).
export const saveAuth = (email, password) => {
  const token = btoa(unescape(encodeURIComponent(`${email}:${password}`)));
  sessionStorage.setItem(TOKEN_KEY, token);
};

export const getAuthToken = () => sessionStorage.getItem(TOKEN_KEY);
export const isLoggedIn = () => !!getAuthToken();
export const logout = () => sessionStorage.removeItem(TOKEN_KEY);
