// src/services/errorLogger.ts
import { AxiosError } from 'axios';

// הגדרת הטיפוס כאן במקום בקובץ נפרד
export interface ApiError extends Error {
  originalError: AxiosError;
  shouldRetry: boolean;
  shouldLogout?: boolean;
  status?: number;
  code?: string;
}

interface ErrorDetails {
    message: string;
    url?: string;
    method?: string;
    status?: number;
    data?: any;
}

interface ProcessedError {
    userMessage: string;
    shouldRetry: boolean;
    shouldLogout?: boolean;
}

/**
 * מעבד שגיאה ומחזיר אובייקט עם כל המידע הנדרש
 */
export const processApiError = (error: AxiosError, context?: string): ApiError => {
    // רישום השגיאה
    logError(error, context);
    
    // זיהוי סוג השגיאה ויצירת הודעה מותאמת
    const errorAnalysis = analyzeError(error);
    
    // יצירת שגיאה מותאמת במקום הוספת properties לשגיאה הקיימת
    const apiError = new Error(errorAnalysis.userMessage) as ApiError;
    apiError.name = 'ApiError';
    apiError.originalError = error;
    apiError.shouldRetry = errorAnalysis.shouldRetry;
    apiError.shouldLogout = errorAnalysis.shouldLogout;
    apiError.status = error.response?.status;
    apiError.code = error.code;
    
    return apiError;
};

/**
 * מנתח את השגיאה ומחזיר המלצות לטיפול
 */
/**
 * מנתח את השגיאה ומחזיר המלצות לטיפול
 */
const analyzeError = (error: AxiosError): ProcessedError => {
    let userMessage = 'An unexpected error occurred. Please try again.';
    let shouldRetry = true;
    let shouldLogout = false;

    if (error.response) {
        // מפה לטיפול בסטטוסים
        const statusHandlers: Record<number, Partial<ProcessedError>> = {
            400: { 
                userMessage: 'Bad Request. Please check your input.', 
                shouldRetry: false 
            },
            401: { 
                userMessage: 'Unauthorized. Please log in again.', 
                shouldRetry: false, 
                shouldLogout: true 
            },
            403: { 
                userMessage: 'Forbidden. You do not have permission to perform this action.', 
                shouldRetry: false 
            },
            404: { 
                userMessage: 'The requested resource was not found.', 
                shouldRetry: false 
            },
            429: { 
                userMessage: 'Too many requests. Please wait a moment and try again.', 
                shouldRetry: true 
            },
            500: { 
                userMessage: 'Server error. Please try again later.', 
                shouldRetry: true 
            },
            502: { 
                userMessage: 'Server error. Please try again later.', 
                shouldRetry: true 
            },
            503: { 
                userMessage: 'Server error. Please try again later.', 
                shouldRetry: true 
            },
            504: { 
                userMessage: 'Server timeout. Please try again.', 
                shouldRetry: true 
            }
        };

        const handler = statusHandlers[error.response.status];
        if (handler) {
            userMessage = handler.userMessage || userMessage;
            shouldRetry = handler.shouldRetry ?? shouldRetry;
            shouldLogout = handler.shouldLogout ?? shouldLogout;
        }
        
        // אם השרת מחזיר הודעה מותאמת
        if (error.response.data && typeof (error.response.data as any).message === 'string') {
            userMessage = (error.response.data as any).message;
        }

    } else if (error.request) {
        // מפה לטיפול בשגיאות רשת
        const networkErrors: Record<string, string> = {
            'ECONNABORTED': 'Request timed out. Please check your connection and try again.',
            'ERR_NETWORK': 'Network error. Please check your internet connection.',
        };

        userMessage = networkErrors[error.code || ''] || 
                     'Connection failed. Please check your internet connection and try again.';
        shouldRetry = true;
        
    } else {
        // שגיאה בהגדרת הבקשה
        userMessage = `Request setup error: ${error.message}`;
        shouldRetry = false;
    }

    return { userMessage, shouldRetry, shouldLogout };
};

/**
 * רושם את השגיאה בפורמט מסודר
 */
const logError = (error: AxiosError, context?: string): void => {
    const details: ErrorDetails = {
        message: error.message,
        url: error.config?.url,
        method: error.config?.method?.toUpperCase(),
        status: error.response?.status,
        data: error.response?.data,
    };

    let logMessage = `API Error${context ? ` (${context})` : ''}:`;
    if (details.method && details.url) {
        logMessage += `\n  Request: ${details.method} ${details.url}`;
    }
    if (details.status) {
        logMessage += `\n  Status: ${details.status}`;
    }
    logMessage += `\n  Message: ${details.message}`;
    if (details.data) {
        try {
            logMessage += `\n  Response Data: ${JSON.stringify(details.data, null, 2)}`;
        } catch (e) {
            logMessage += `\n  Response Data: (Could not stringify)`;
        }
    }

    console.error(logMessage);

    // שליחה לשירות חיצוני בפרודקשן
    if (process.env.NODE_ENV === 'production') {
        // sendToErrorReportingService(error, details);
    }
};

/**
 * טיפול בשגיאות כלליות (לא Axios)
 */
export const logGenericError = (error: Error, context?: string): void => {
    console.error(`Generic Error${context ? ` (${context})` : ''}: ${error.message}`, error);
    
    // שליחה לשירות חיצוני בפרודקשן
    if (process.env.NODE_ENV === 'production') {
        // sendToErrorReportingService(error);
    }
};