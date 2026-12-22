import axios from "axios";

// The key is injected at build time from the VITE_API_KEY environment variable
// (see .env.example). Never hard-code it or paste it into comments.
export const API_KEY = import.meta.env.VITE_API_KEY;

const movieInstance = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: { api_key: API_KEY, language: "en-US" },
});

export { movieInstance };
