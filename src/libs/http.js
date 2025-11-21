import axios from "axios";

export const http = axios.create({
  baseURL: import.meta.env.VITE_APP_URL || import.meta.env.VITE_APP_URL,
  timeout: 10000,
});
