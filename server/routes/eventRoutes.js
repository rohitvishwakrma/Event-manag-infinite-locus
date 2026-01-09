const express = require('express');
const { body, query, param } = require('express-validator');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const {
  createEvent,
  getEvents,
  getEvent,
  updateEvent,
  deleteEvent,
  registerForEvent,
  getEventRegistrations
} = require('../controllers/eventController');
const { protect } = require('../middleware/authMiddleware');
const { isOrganizer } = require('../middleware/roleMiddleware');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);
  
  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Only images are allowed'));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: fileFilter
});

// Validation rules
const eventValidation = [
  body('title')
    .trim()
    .isLength({ min: 3, max: 200 })
    .withMessage('Title must be between 3 and 200 characters'),
  body('description')
    .trim()
    .isLength({ min: 10 })
    .withMessage('Description must be at least 10 characters'),
  body('date')
    .isISO8601()
    .withMessage('Please provide a valid date'),
  body('location')
    .trim()
    .notEmpty()
    .withMessage('Location is required'),
  body('category')
    .trim()
    .notEmpty()
    .withMessage('Category is required'),
  body('maxParticipants')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Max participants must be a positive integer'),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number')
];

const registrationValidation = [
  body('ticketType')
    .optional()
    .isString()
    .withMessage('Ticket type must be a string'),
  body('quantity')
    .optional()
    .isInt({ min: 1, max: 10 })
    .withMessage('Quantity must be between 1 and 10'),
  body('dietaryRequirements')
    .optional()
    .isString()
    .withMessage('Dietary requirements must be a string'),
  body('specialRequests')
    .optional()
    .isString()
    .withMessage('Special requests must be a string')
];

// Query validation
const getEventsValidation = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  query('category')
    .optional()
    .isString()
    .withMessage('Category must be a string'),
  query('status')
    .optional()
    .isIn(['draft', 'upcoming', 'ongoing', 'completed', 'cancelled'])
    .withMessage('Invalid status value'),
  query('sortBy')
    .optional()
    .isIn(['date', 'title', 'createdAt', 'currentParticipants'])
    .withMessage('Invalid sort field'),
  query('sortOrder')
    .optional()
    .isIn(['ASC', 'DESC'])
    .withMessage('Sort order must be ASC or DESC')
];

// Routes
router.route('/')
  .get(getEventsValidation, getEvents)
  .post(protect, isOrganizer, upload.single('image'), eventValidation, createEvent);

router.route('/:id')
  .get(param('id').isInt().withMessage('Event ID must be an integer'), getEvent)
  .put(protect, isOrganizer, upload.single('image'), eventValidation, updateEvent)
  .delete(protect, isOrganizer, deleteEvent);

router.route('/:id/register')
  .post(protect, registrationValidation, registerForEvent);

router.route('/:id/registrations')
  .get(protect, isOrganizer, getEventRegistrations);

module.exports = router;