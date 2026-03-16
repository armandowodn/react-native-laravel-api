
import { API_CONFIG } from "../config/app";
import api from "./api";
import {
  Alert
} from "react-native";
const baseURL =
  API_CONFIG.PORT !== ""
    ? `${API_CONFIG.BASE_URL}:${API_CONFIG.PORT}`
    : API_CONFIG.BASE_URL;


export const Request = {
  get : async (url, params = {})=> {
    return api.get(url, { params })
      .then(res => {
          const d = res.data;
          return Promise.resolve(d.data);
      })
      .catch(error => {
          return Promise.reject(error);
      });
  },
  post : async (url, params = {})=> {
    return api.post(url, { params })
      .then(res => {
          const d = res.data;
          if(d.msg != "") {
            Alert.alert((d.msgType == "success" ? "Success" : "Invalid"), d.msg);
          }
          if(d.msgType == "success") {
            
            return Promise.resolve(d.data);
          }
          else {
            
            return Promise.reject(d.data);
          }
          
      })
      .catch(error => {
        console.log(error)
          return Promise.reject(error);
      });
  },
  register : async (url, data = {})=> {
    return api.post(url, data)
      .then(res => {
          const d = res.data;
          console.log(d)
          return Promise.resolve(d);
      })
      .catch(error => {
          return Promise.reject(error);
      });
  },
  login : async (url, data = {})=> {
    return api.post(url, data)
      .then(res => {
          const d = res.data;
          console.log(d)
          return Promise.resolve(d);
      })
      .catch(error => {
          return Promise.reject(error);
      });
  },
  // login : async (url, data = {}) => {
  //   try {
  //     const response = await api.post(url, data);
  //     //Alert.alert("Invalid", "Please enter email and password");
      
  //     return response.data;
  //   } catch (error) {
  //     Alert.alert("Error", "Something wrong from the server.");
  //     console.log("POST ERROR:", error);
  //     throw error;
  //   }
  // },
};

// export const get = async (url, params = {}) => {
//   try {
//     const response = await api.get(url, { params });
//     return response.data;
//   } catch (error) {
//     console.log("GET ERROR:", error);
//     throw error;
//   }
// };

// export const post = async (url, data = {}) => {
//   try {
//     const response = await api.post(url, data);
//     return response.data;
//   } catch (error) {
//     console.log("POST ERROR:", error);
//     throw error;
//   }
// };

// export const put = async (url, data = {}) => {
//   try {
//     const response = await api.put(url, data);
//     return response.data;
//   } catch (error) {
//     console.log("PUT ERROR:", error);
//     throw error;
//   }
// };