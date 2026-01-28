import axios from "axios";
console.log(process.env.REACT_APP_API_UR);
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "https://pastebin-backend-one.vercel.app",
});

export default API;
