// src/services/socketService.ts
import { io, Socket } from 'socket.io-client';
import { fetchDashboardData } from '../store/slices/skipperDashboard/dashboardSlice';
import { store } from '../store/store'; // ייבוא ישיר של ה-store

const SOCKET_URL = 'http://localhost:3000';
let socket: Socket;

export const initiateSocketConnection = () => {
  if (socket?.connected) return;
  socket = io(SOCKET_URL, { transports: ['websocket'] });
  console.log(`Connecting socket to ${SOCKET_URL}...`);
  socket.on('connect', () => console.log('Socket connected successfully with ID:', socket.id));
  socket.on('connect_error', (err) => console.error('Socket connection error:', err.message));
};

export const disconnectSocket = () => {
  if (socket) socket.disconnect();
};

export const subscribeToSailsUpdates = () => {
  if (!socket) return;
  socket.on('sails_updated', () => {
    console.log('Received "sails_updated" event, dispatching fetchDashboardData...');
    // בצע dispatch ישירות דרך ה-store שיובא
    store.dispatch(fetchDashboardData());
  });
};

export const unsubscribeFromSailsUpdates = () => {
  if (!socket) return;
  socket.off('sails_updated');
};