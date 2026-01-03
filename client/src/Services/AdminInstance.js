import axios from "axios";
const adminInstance = axios.create({
  baseURL: "http://localhost:3000/admin",
});

adminInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("AdminToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
export default adminInstance;
