import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { handleApiError, createEnhancedError } from './errorLogger';

type ErrorResponse = {
  message?: string;
  [key: string]: any;
};

// Configuration from environment variables
const baseURL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api';
const timeout = parseInt(process.env.REACT_APP_API_TIMEOUT || '60000');

// Create axios instance with default configuration
const axiosInstance: AxiosInstance = axios.create({
  baseURL,
  timeout,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging outgoing requests
axiosInstance.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`, {
      data: config.data,
      params: config.params,
    });
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors globally
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    console.log(`API Response: ${response.status} ${response.config.url}`, {
      data: response.data,
    });
    return response;
  },
  (error: AxiosError<ErrorResponse>) => {
    handleApiError(error);
    return Promise.reject(error);
  }
);

// HTTP Service wrapper functions
const get = async <T = any>(url: string, config?: AxiosRequestConfig): Promise<T> => {
  try {
    const response = await axiosInstance.get<T>(url, config);
    return response.data;
  } catch (error) {
    throw createEnhancedError(error as AxiosError<ErrorResponse>);
  }
};

const post = async <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
  try {
    const response = await axiosInstance.post<T>(url, data, config);
    return response.data;
  } catch (error) {
    throw createEnhancedError(error as AxiosError<ErrorResponse>);
  }
};

const put = async <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
  try {
    const response = await axiosInstance.put<T>(url, data, config);
    return response.data;
  } catch (error) {
    throw createEnhancedError(error as AxiosError<ErrorResponse>);
  }
};

const del = async <T = any>(url: string, config?: AxiosRequestConfig): Promise<T> => {
  try {
    const response = await axiosInstance.delete<T>(url, config);
    return response.data;
  } catch (error) {
    throw createEnhancedError(error as AxiosError<ErrorResponse>);
  }
};

// Utility function to check server connectivity
const checkConnectivity = async (): Promise<boolean> => {
  try {
    await axiosInstance.get('/health');
    return true;
  } catch (error) {
    console.warn(' Server connectivity check failed');
    return false;
  }
};

// Export the service
export const httpService = {
  get,
  post,
  put,
  del,
  checkConnectivity,
  // Export the axios instance for advanced usage if needed
  instance: axiosInstance,
};

// Export individual functions for named imports
export { get, post, put, del, checkConnectivity };

// Export types for TypeScript users
export type { AxiosRequestConfig, AxiosResponse, AxiosError };