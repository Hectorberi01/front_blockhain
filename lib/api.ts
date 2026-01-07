import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://bakendblockchain.onrender.com";

export const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
