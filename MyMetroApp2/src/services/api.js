import axios from 'axios'
import { Storage } from "../storage/storage";
import { API_CONFIG } from "../config/app";
import {
  Alert
} from "react-native";
// const api = axios.create({
//     baseURL: '/api', // Laravel API route
//     headers: {
//         'X-Requested-With': 'XMLHttpRequest',
//         'Accept': 'application/json'
//     }
// })
const baseURL =
  API_CONFIG.PORT !== ""
    ? `${API_CONFIG.BASE_URL}:${API_CONFIG.PORT}`
    : API_CONFIG.BASE_URL;
const api = axios.create({
  baseURL: baseURL+'/api',
  //timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  async (config) => {
    const token = await Storage.storageGet("token");
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log(
      `[API REQUEST] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`
    );
    return config;
  }
);

// Optional: global error handler
api.interceptors.response.use(
    response => {
        // optional: check for success message in response.data
        if (response?.data?.msg) {
            //show(response.data.msgType, response.data.message) // global success toast
        }
        return response
    },
    error => {
        console.log(error.response?.status)
        Alert.alert("Error", "Something wrong from the server.");
        //show('error', 'Oops! Something went wrong.')
        if (error.response?.status === 401) {
            /*SESSION EXPIRED : Toast */
            //show('error', error.response.data.message)
            Alert.alert("Invalid", "Session Expired");
        }
        else if (error.response?.status === 422) {
            //show('warn', error.response.data.message)
        }
        else {
            //show('error', 'Oops! Something went wrong.')
        }
        return Promise.reject(error)
    }
)

export default api;