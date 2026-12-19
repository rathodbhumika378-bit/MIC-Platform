import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/auth/",
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("micAccessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Posts aur Reels ke liye alag API instance
export const SOCIAL_API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/social/",
});

SOCIAL_API.interceptors.request.use((config) => {
  const token = localStorage.getItem("micAccessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;