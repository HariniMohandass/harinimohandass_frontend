// src/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://harinimohandass-backend.onrender.com/api", // <-- must include protocol + port
  timeout: 5000
});

export default api;
