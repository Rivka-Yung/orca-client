// const API_URL = 'http://localhost:3000'; 

export const apiConfig = {
//   baseURL: API_URL,
//   timeout: 10000,
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:3000',
  timeout: Number(process.env.REACT_APP_API_TIMEOUT) || 60000,
//   withCredentials: false
      withCredentials: true,
};

