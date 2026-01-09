import io from 'socket.io-client';

class SocketService {
  constructor() {
    this.socket = null;
    this.listeners = new Map();
  }

  connect() {
    if (!this.socket) {
      const token = localStorage.getItem('token');
      this.socket = io(process.env.REACT_APP_WS_URL || 'http://localhost:5000', {
        auth: {
          token: token
        },
        transports: ['websocket', 'polling']
      });

      this.setupEventListeners();
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.listeners.clear();
    }
  }

  setupEventListeners() {
    this.socket.on('connect', () => {
      console.log('Connected to WebSocket server');
      this.emit('user-connected');
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
    });

    this.socket.on('connect_error', (error) => {
      console.error('WebSocket connection error:', error);
    });

    // Auto-reconnect
    this.socket.on('reconnect', (attemptNumber) => {
      console.log('Reconnected to WebSocket server, attempt:', attemptNumber);
    });

    // Register existing listeners
    this.listeners.forEach((handlers, event) => {
      handlers.forEach(handler => {
        this.on(event, handler);
      });
    });
  }

  emit(event, data) {
    if (this.socket) {
      this.socket.emit(event, data);
    }
  }

  on(event, handler) {
    if (this.socket) {
      this.socket.on(event, handler);
    } else {
      // Store handler for when socket connects
      if (!this.listeners.has(event)) {
        this.listeners.set(event, new Set());
      }
      this.listeners.get(event).add(handler);
    }
  }

  off(event, handler) {
    if (this.socket) {
      this.socket.off(event, handler);
    } else {
      if (this.listeners.has(event)) {
        this.listeners.get(event).delete(handler);
      }
    }
  }

  // Specific event helpers
  joinEvent(eventId) {
    this.emit('join-event', eventId);
  }

  leaveEvent(eventId) {
    this.emit('leave-event', eventId);
  }

  // Real-time event updates
  onEventUpdate(handler) {
    this.on('event-update', handler);
  }

  onRegistrationUpdate(handler) {
    this.on('registration-update', handler);
  }

  onNotification(handler) {
    this.on('notification', handler);
  }

  // Typing indicators
  startTyping(eventId) {
    this.emit('typing-start', { eventId });
  }

  stopTyping(eventId) {
    this.emit('typing-stop', { eventId });
  }

  onUserTyping(handler) {
    this.on('user-typing', handler);
  }
}

export default new SocketService();