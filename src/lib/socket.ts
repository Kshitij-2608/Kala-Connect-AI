// Socket.IO configuration for both development and production
import { Server } from 'socket.io';

// Check if we're in a serverless environment (Vercel)
const isServerless = process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME;

export const setupSocket = (io: Server) => {
  if (isServerless) {
    console.log('Socket.IO disabled in serverless environment');
    return;
  }

  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);
    
    // Handle messages
    socket.on('message', (msg: { text: string; senderId: string }) => {
      // Echo: broadcast message only the client who send the message
      socket.emit('message', {
        text: `Echo: ${msg.text}`,
        senderId: 'system',
        timestamp: new Date().toISOString(),
      });
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });

    // Send welcome message
    socket.emit('message', {
      text: 'Welcome to WebSocket Echo Server!',
      senderId: 'system',
      timestamp: new Date().toISOString(),
    });
  });
};

// Export a function to initialize Socket.IO client
export function initializeSocket() {
  if (typeof window !== 'undefined' && !isServerless) {
    // Only initialize on client side and not in serverless
    return import('socket.io-client').then(({ io }) => {
      return io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3000', {
        path: '/api/socketio'
      });
    });
  }
  return Promise.resolve(null);
}