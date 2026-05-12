import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});


// for local setup 

// const api = axios.create({
//   baseURL: import.meta.env.API_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

export default api;

