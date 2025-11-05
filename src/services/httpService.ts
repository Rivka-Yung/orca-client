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

// Interceptor לבקשות - מוסיף את ה-Authorization Header עם ה-token
// axiosInstance.interceptors.request.use(
//     (config) => {
//         const token = localStorage.getItem('token'); // או ממקור אחר
//         if (token) {
//             config.headers = config.headers || {};
//             config.headers.Authorization = `Bearer ${token}`;
//         }
//         return config;
//     },
axiosInstance.interceptors.request.use(
    (config) => {
        // שלב 2.1: קרא את כל אובייקט המשתמש מה-localStorage
        const userJson = localStorage.getItem('user');

        if (userJson) {
            try {
                // שלב 2.2: פעם אחת, המידע הוא JSON, אז צריך לעשות לו parse
                const userData = JSON.parse(userJson);

                // שלב 2.3: בדוק אם יש טוקן בתוך האובייקט שקיבלנו
                if (userData && userData.token) {
                    // שלב 2.4: השתמש בטוקן הזה כדי להוסיף את ההידר
                    config.headers = config.headers || {};
                    config.headers.Authorization = `Bearer ${userData.token}`;
                }
            } catch (error) {
                console.error("Failed to parse user data from localStorage", error);
            }
        }

        return config;
    },
    (error: AxiosError) => {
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
        // כל הטיפול בשגיאות עובר דרך הלוגר
        const apiError = processApiError(error, 'HTTP Request');

        // טיפול מיוחד בהתאם לסוג השגיאה
        if (apiError.shouldLogout) {
            // כאן אפשר להוסיף לוגיקה לניתוב לדף לוגין
            // או לנקות את הטוכן
            // window.location.href = '/login';
            console.warn('User should be logged out due to authentication error');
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