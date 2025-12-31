/**
 * AXIOS interceptors used to add authentication header and process common response error
 */

import axios from "axios";
import config from "../../config/config";

//create axios instance with base URL and common request content type
const instance = axios.create({
  baseURL: config.apiBaseUrl,
  headers: {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  },
});

export default instance;
