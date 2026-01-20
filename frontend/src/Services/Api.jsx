import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:5000/api",
  timeout: 60000, // 60 seconds timeout for file uploads
});

// Remove any global headers that might interfere with FormData
api.interceptors.request.use((config) => {
  // Let axios handle Content-Type for FormData
  if (config.data instanceof FormData) {
    delete config.headers['Content-Type'];
  }
  return config;
});
