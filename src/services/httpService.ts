// src/services/httpService.ts
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { processApiError } from './errorLogger';
import { apiConfig } from '../config/apiConfig';
import { ApiError } from './errorLogger';

// יצירת אינסטנס של Axios עם הגדרות בסיס
const axiosInstance: AxiosInstance = axios.create({
    baseURL: apiConfig.baseURL,
    timeout: apiConfig.timeout,
    withCredentials: apiConfig.withCredentials,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor לבקשות - הוספת JWT token אוטומטית
axiosInstance.interceptors.request.use(
    (config) => {
        // קריאת המשתמש מ-localStorage
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            try {
                const userData = JSON.parse(storedUser);
                if (userData.token) {
                    config.headers.Authorization = `Bearer ${userData.token}`;
                } else {
                }
            } catch (error) {
                localStorage.removeItem('user');
            }
        } else {
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor לתגובות - מעביר הכל ללוגר לטיפול
axiosInstance.interceptors.response.use(
    (response: AxiosResponse) => {
        // תגובות מוצלחות עוברות כרגיל
        return response;
    },
    (error: AxiosError) => {
        
        // Handle 304 Not Modified responses gracefully for polling
        if (error.response?.status === 304) {
            // Return the previous response data if available
            return error.response;
        }

        // כל הטיפול בשגיאות עובר דרך הלוגר
        const apiError = processApiError(error, 'HTTP Request');

        // טיפול מיוחד בהתאם לסוג השגיאה
        if (apiError.shouldLogout || (error.response?.status === 401 || error.response?.status === 403)) {
            // ניקוי הטוכן והפניה לדף הכניסה
            localStorage.removeItem('user');
            // הפניה לדף הכניסה
            if (window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        }

        // החזרת השגיאה המותאמת במקום השגיאה המקורית
        throw apiError;
    }
);


/**
 * מבצע בקשת GET.
 */
async function get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response: AxiosResponse<T> = await axiosInstance.get<T>(url, config);
    return response.data;
}

/**
 * מבצע בקשת POST.
 */
async function post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response: AxiosResponse<T> = await axiosInstance.post<T>(url, data, config);
    return response.data;
}

/**
 * מבצע בקשת PUT.
 */
async function put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response: AxiosResponse<T> = await axiosInstance.put<T>(url, data, config);
    return response.data;
}

/**
 * מבצע בקשת DELETE.
 */
async function del<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response: AxiosResponse<T> = await axiosInstance.delete<T>(url, config);
    return response.data;
}



// ייצוא מרוכז של הפונקציות
export const httpService = {
    get,
    post,
    put,
    del,
};

// ייצוא נוסף של האינסטנס עצמו למקרי צורך מיוחדים
export { axiosInstance };