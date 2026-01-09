const { Server } = require('socket.io');

const initializeSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: process.env.FRONTEND_URL || 'http://localhost:3000',
      methods: ['GET', 'POST'],
      credentials: true
    },
    transports: ['websocket', 'polling']
  });

  // Store connected users
  const connectedUsers = new Map();

  io.on('connection', (socket) => {
    console.log(` User connected: ${socket.id}`);
    
    // User joins with user ID
    socket.on('user-join', (userId) => {
      connectedUsers.set(socket.id, userId);
      console.log(` User ${userId} joined`);
      
      // Join user to their personal room
      socket.join(`user-${userId}`);
    });

    // Join event room
    socket.on('join-event', (eventId) => {
      socket.join(`event-${eventId}`);
      console.log(`Socket ${socket.id} joined event ${eventId}`);
    });

    // Leave event room
    socket.on('leave-event', (eventId) => {
      socket.leave(`event-${eventId}`);
      console.log(` Socket ${socket.id} left event ${eventId}`);
    });

    // Typing indicators
    socket.on('typing-start', ({ eventId, userId }) => {
      socket.to(`event-${eventId}`).emit('user-typing', { userId, eventId });
    });

    socket.on('typing-stop', ({ eventId, userId }) => {
      socket.to(`event-${eventId}`).emit('user-stopped-typing', { userId, eventId });
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      const userId = connectedUsers.get(socket.id);
      if (userId) {
        console.log(` User ${userId} disconnected`);
        connectedUsers.delete(socket.id);
      } else {
        console.log(` Socket ${socket.id} disconnected`);
      }
    });
  });

  return io;
};

module.exports = initializeSocket;