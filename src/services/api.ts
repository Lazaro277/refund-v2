import axios from "axios";

export const api = axios.create({
  baseURL: " https://refund-v2-api.onrender.com",
});
