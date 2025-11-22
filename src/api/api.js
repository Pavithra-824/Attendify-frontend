import axios from "axios";

export const API = axios.create({
  baseURL: "http://localhost:8080"
});

export function getErrorMessage(err) {
  if (err?.response?.data) return JSON.stringify(err.response.data);
  return err?.message || "Unknown error";
}
