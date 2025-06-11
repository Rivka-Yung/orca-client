import { AxiosError } from 'axios';

// Types
export type LogLevel = 'error' | 'warn' | 'info';

export type HttpErrorDetails = {
  url: string;
  method: string;
  message: string;
  status: number;
  statusText: string;
  timestamp: string;
};

export type LogEntry = {
  timestamp: string;
  level: LogLevel;
  message: string;
  details?: unknown;
};

type ErrorResponse = {
  message?: string;
  [key: string]: any;
};

// Helper function to create log entry
const formatLogEntry = (level: LogLevel, message: string, details?: unknown): string => {
  const entry: LogEntry = {
    timestamp: new Date().toISOString(),
    level,
    message
  };

  if (details !== undefined) {
    entry.details = details;
  }

  return JSON.stringify(entry);
};

// Main logging functions
export const logError = (error: Error | string, details?: unknown): void => {
  const message = error instanceof Error ? error.message : error;
  console.error(formatLogEntry('error', message, details));
};

export const logWarning = (message: string, details?: unknown): void => {
  console.warn(formatLogEntry('warn', message, details));
};

export const logInfo = (message: string, details?: unknown): void => {
  console.info(formatLogEntry('info', message, details));
};

// Map HTTP status codes to user-friendly messages
export const getErrorMessageByStatus = (status: number): string => {
  switch (status) {
    case 400:
      return '📝 Bad Request - Check your request data';
    case 401:
      return '🔐 Unauthorized - Authentication required';
    case 403:
      return '🚫 Forbidden - Access denied';
    case 404:
      return '🔍 Not Found - Resource does not exist';
    case 422:
      return '📋 Validation Error - Check your input data';
    case 500:
      return '⚠️ Internal Server Error - Server issue';
    case 502:
      return '🌐 Bad Gateway - Server communication issue';
    case 503:
      return '🚧 Service Unavailable - Server temporarily down';
    default:
      return `❓ Unexpected Error: ${status}`;
  }
};

// Handle API errors
export const handleApiError = (error: AxiosError<ErrorResponse>): HttpErrorDetails => {
  const { response, request, message, config } = error;
  
  const errorDetails: HttpErrorDetails = {
    url: config?.url || 'Unknown URL',
    method: config?.method?.toUpperCase() || 'Unknown Method',
    message: 'Unknown Error',
    status: 0,
    statusText: 'No Status Text',
    timestamp: new Date().toISOString(),
  };

  if (response) {
    // Server responded with error status
    errorDetails.message = response.data?.message || response.statusText || 'Server Error';
    errorDetails.status = response.status;
    errorDetails.statusText = response.statusText;

    logError(getErrorMessageByStatus(response.status), {
      status: response.status,
      statusText: response.statusText,
      data: response.data,
      headers: response.headers,
    });

  } else if (request) {
    // Network error or no response
    errorDetails.message = 'Network Error - No response from server';
    logError('🌐 Network Error - No response received', {
      url: config?.url,
      method: config?.method,
      timeout: config?.timeout,
    });

  } else {
    // Request setup error
    errorDetails.message = message;
    logError('⚙️ Request Setup Error', message);
  }

  return errorDetails;
};

// Create enhanced error object with more context
export const createEnhancedError = (error: AxiosError<ErrorResponse>): Error => {
  const enhancedError = new Error();
  
  if (error.response) {
    enhancedError.name = `HttpError${error.response.status}`;
    enhancedError.message = error.response.data?.message || error.response.statusText || 'Server Error';
  } else if (error.request) {
    enhancedError.name = 'NetworkError';
    enhancedError.message = 'Network Error - Unable to reach server';
  } else {
    enhancedError.name = 'RequestError';
    enhancedError.message = error.message || 'Request setup error';
  }
  
  return enhancedError;
};
