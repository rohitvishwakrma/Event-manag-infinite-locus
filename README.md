# Event Management Project

This is a fullstack event management application with a React frontend and a Node.js backend.

## Structure

- `client/` - React frontend
  - `src/components/` - Navbar, EventCard, ProtectedRoute
  - `src/pages/` - Login, Register, Dashboard, CreateEvent, Events
  - `src/services/` - API service
  - `src/context/` - AuthContext
  - `src/App.jsx` - Main app
- `server/` - Node backend
  - `models/` - User, Event, Registration
  - `routes/` - authRoutes, eventRoutes, registerRoutes
  - `controllers/` - (empty placeholder)
  - `middleware/` - auth middleware
  - `server.js` - Entry point

See each folder for more details.
