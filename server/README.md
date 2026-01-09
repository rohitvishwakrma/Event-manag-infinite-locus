# Event Management Backend API

1.Backend API for the Event Management Dashboard built with Node.js, Express, and PostgreSQL.

## Features

- **Authentication**: JWT-based authentication with refresh tokens
- **Event Management**: CRUD operations for events
- **Registration System**: Event registration with multiple ticket types
- **Real-time Updates**: Socket.io for live notifications
- **Email Service**: Automated emails for registrations and reminders
- **File Uploads**: Image uploads for events and user avatars
- **Database**: PostgreSQL with Sequelize ORM
- **Security**: Helmet, CORS, rate limiting, input validation

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL with Sequelize ORM
- **Authentication**: JWT, bcryptjs
- **Real-time**: Socket.io
- **Email**: Nodemailer
- **Validation**: Express-validator
- **File Upload**: Multer

## Getting Started

### Prerequisites
- Node.js 16+
- PostgreSQL 12+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd event-management-dashboard/backend# Event Management Backend API

Backend API for the Event Management Dashboard built with Node.js, Express, and PostgreSQL.

## Features

- **Authentication**: JWT-based authentication with refresh tokens
- **Event Management**: CRUD operations for events
- **Registration System**: Event registration with multiple ticket types
- **Real-time Updates**: Socket.io for live notifications
- **Email Service**: Automated emails for registrations and reminders
- **File Uploads**: Image uploads for events and user avatars
- **Database**: PostgreSQL with Sequelize ORM
- **Security**: Helmet, CORS, rate limiting, input validation

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL with Sequelize ORM
- **Authentication**: JWT, bcryptjs
- **Real-time**: Socket.io
- **Email**: Nodemailer
- **Validation**: Express-validator
- **File Upload**: Multer

## Getting Started

### Prerequisites
- Node.js 16+
- PostgreSQL 12+
- npm or yarn

### Installation
 npm install

 ### database-setup
3.Set up SQL database:

 `CREATE DATABASE event_management;
  CREATE USER event_user WITH PASSWORD 'your_password';
  GRANT ALL PRIVILEGES ON DATABASE event_management TO event_user;
`
##Configure environment variable
     cp .env.example .env
# Edit .env with your configuration

##Start the server:
npm run dev

## Final Backend Structure:
backend/
├── src/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── eventController.js
│   │   └── userController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Event.js
│   │   ├── Registration.js
│   │   └── Notification.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── eventRoutes.js
│   │   └── userRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── roleMiddleware.js
│   │   └── errorMiddleware.js
│   ├── config/
│   │   ├── database.js
│   │   └── socket.js
│   ├── services/
│   │   ├── emailService.js
│   │   └── notificationService.js
│   ├── utils/
│   │   └── helpers.js
│   └── app.js
├── uploads/
│   └── avatars/
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md

##The backend is now complete with:
- Authentication system (JWT, refresh tokens)
- Event management (CRUD operations)
- Registration system
- Real-time updates with Socket.io
- Email notifications
- File uploads (avatars, event images)
- Database models with Sequelize
- Input validation
- Error handling
- Security middleware