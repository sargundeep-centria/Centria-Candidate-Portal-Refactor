import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';

// API Configuration
const API_BASE_URL = import.meta.env.CANDIDATE_API_BASE_URL || 'http://localhost:3001';
const API_TIMEOUT = Number(import.meta.env.CANDIDATE_API_TIMEOUT) || 10000;
const API_KEY = import.meta.env.CANDIDATE_API_KEY;

// Create generic axios instance
const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    'accept': 'application/json',
  },
});

// Request interceptor: Add auth token and API key
axiosClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Add API key header
    if (API_KEY && config.headers) {
      config.headers['x-api-key'] = API_KEY;
    }
    
    // Get token from localStorage
    const token = localStorage.getItem('authToken');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor: Handle errors globally
axiosClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data as any;
      
      switch (status) {
        case 401:
          break;
          
        case 403:
          break;
          
        case 404:
          break;
          
        case 429:
          break;
          
        case 500:
        case 502:
        case 503:
          break;
          
        default:
          break;
      }
      
      return Promise.reject({
        status,
        message: data?.message || 'An error occurred',
        data: data,
      });
    } else if (error.request) {
      return Promise.reject({
        status: 0,
        message: 'Network error. Please check your internet connection.',
        data: null,
      });
    } else {
      return Promise.reject({
        status: 0,
        message: error.message || 'An error occurred while setting up the request',
        data: null,
      });
    }
  }
);

export default axiosClient;
