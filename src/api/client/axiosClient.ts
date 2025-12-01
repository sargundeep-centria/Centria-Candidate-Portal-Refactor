import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';

// API Configuration
const API_BASE_URL = import.meta.env.CANDIDATE_API_BASE_URL || 'http://localhost:3001';
const API_TIMEOUT = Number(import.meta.env.CANDIDATE_API_TIMEOUT) || 10000;
const API_KEY = import.meta.env.CANDIDATE_API_KEY;

// Debug: Log environment variables in development
if (import.meta.env.DEV) {
  console.log('[Axios Client] Environment Variables:', {
    API_BASE_URL,
    API_KEY: API_KEY ? '***' + API_KEY.slice(-4) : 'NOT SET',
    API_TIMEOUT,
  });
}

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
    
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log request in development
    if (import.meta.env.DEV) {
      console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`, config.data);
    }
    
    return config;
  },
  (error: AxiosError) => {
    console.error('[API Request Error]', error);
    return Promise.reject(error);
  }
);

// Response interceptor: Handle errors globally
axiosClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // Log response in development
    if (import.meta.env.DEV) {
      console.log(`[API Response] ${response.config.method?.toUpperCase()} ${response.config.url}`, response.data);
    }
    
    return response;
  },
  (error: AxiosError) => {
    // Handle different error types
    if (error.response) {
      // Server responded with error status
      const status = error.response.status;
      const data = error.response.data as any;
      
      console.error(`[API Error ${status}]`, error.response.data);
      
      switch (status) {
        case 401:
          // Unauthorized - clear token and redirect to login
          localStorage.removeItem('authToken');
          localStorage.removeItem('candidateId');
          window.location.href = '/';
          break;
          
        case 403:
          // Forbidden
          console.error('Access forbidden:', data?.message || 'You do not have permission to access this resource');
          break;
          
        case 404:
          // Not found
          console.error('Resource not found:', data?.message || 'The requested resource was not found');
          break;
          
        case 429:
          // Too many requests
          console.error('Rate limit exceeded:', data?.message || 'Too many requests, please try again later');
          break;
          
        case 500:
        case 502:
        case 503:
          // Server errors
          console.error('Server error:', data?.message || 'An error occurred on the server');
          break;
          
        default:
          console.error('API error:', data?.message || 'An unexpected error occurred');
      }
      
      // Return formatted error
      return Promise.reject({
        status,
        message: data?.message || 'An error occurred',
        data: data,
      });
    } else if (error.request) {
      // Request was made but no response received (network error)
      console.error('[Network Error]', error.message);
      return Promise.reject({
        status: 0,
        message: 'Network error. Please check your internet connection.',
        data: null,
      });
    } else {
      // Something else happened
      console.error('[Request Setup Error]', error.message);
      return Promise.reject({
        status: 0,
        message: error.message || 'An error occurred while setting up the request',
        data: null,
      });
    }
  }
);

export default axiosClient;
