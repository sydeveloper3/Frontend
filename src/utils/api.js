import axios from "axios";

const TOKEN_KEY = "chat-app-token";
const USER_KEY = "chat-app-user";

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const saveLogin = ({ user, token }) => {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  localStorage.setItem(TOKEN_KEY, token);
};

// Use this instead of axios for routes that need a logged-in user.
const api = axios.create();

api.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${getToken()}`;
  return config;
});

// 401 means that the token is missing or expired, so the user has to login again.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.assign("/login");
    }
    return Promise.reject(error);
  }
);

export default api;
