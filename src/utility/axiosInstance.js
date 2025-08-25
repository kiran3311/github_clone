import axios from "axios"
import { store } from "../store/store"
import { logout } from "../store/authSlice"
import { useNavigate } from "react-router-dom";

// const navigate = useNavigate();


const axios_api = axios.create({

  // baseURL : "http://192.168.100.183:8050"

  baseURL: import.meta.env.VITE_API_URL 
})

axios_api.interceptors.request.use(config => {
  // const token = store.getState().auth.token;
  const token = localStorage.getItem("token")
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axios_api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401 || err.response?.status === 403) {
      alert("Session expired. Please log in again----", err.response.data.message);
      console.log("Error got in axios instance ---", err.response);
      localStorage.removeItem('token');
      store.dispatch(logout());
      logoutuser()
      //alert(err.response.data.message || "Session expired. Please log in again.");
      window.location.href = "/";
      //navigate("/");
    }
    return Promise.reject(err);
  }
);




const logoutuser = async () => {
  try {
    const userID = store.getState().auth.id;
    console.log("User ID in logoutuser:", userID);
    const res = await axios_api.get(`/logoutuser/${userID}`)
    // localStorage.removeItem('token');
    window.location.href = "/"
    //navigate("/");
  } catch (error) {
    console.log("logoutuser ---", error)
  }
}

export default axios_api;

