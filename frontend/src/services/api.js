
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  // Jangan menetapkan Content-Type secara global.
  // Axios akan mengatur JSON atau multipart/form-data
  // sesuai jenis data yang dikirim.
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("mahesa_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
