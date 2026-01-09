const { Op } = require('sequelize');
const Event = require('../models/Event');
const Registration = require('../models/Registration');
const User = require('../models/User');
const { validationResult } = require('express-validator');
const { generateRegistrationCode } = require('../utils/helpers');

// @desc    Create a new event
// @route   POST /api/events
// @access  Private (Organizer/Admin)
exports.createEvent = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        errors: errors.array()
      });
    }
    
    const {
      title,
      description,
      date,
      endDate,
      location,
      venue,
      coordinates,
      category,
      subcategory,
      maxParticipants,
      registrationDeadline,
      price,
      currency,
      status,
      visibility,
      tags,
      requirements,
      whatToBring,
      contactEmail,
      contactPhone,
      website,
      socialLinks
    } = req.body;
    
    const event = await Event.create({
      title,
      description,
      date,
      endDate,
      location,
      venue,
      coordinates,
      category,
      subcategory,
      organizerId: req.user.id,
      image: req.file ? `/uploads/${req.file.filename}` : null,
      maxParticipants,
      registrationDeadline,
      price: price || 0,
      currency: currency || 'USD',
      status: status || 'draft',
      visibility: visibility || 'public',
      tags: tags || [],
      requirements,
      whatToBring,
      contactEmail,
      contactPhone,
      website,
      socialLinks: socialLinks || {}
    });
    
    // Emit socket event for real-time updates
    const io = req.app.get('socketio');
    io.emit('event-created', event);
    
    res.status(201).json({
      status: 'success',
      data: {
        event
      }
    });
  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error creating event'
    });
  }
};

// @desc    Get all events
// @route   GET /api/events
// @access  Public
exports.getEvents = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      category,
      status,
      location,
      dateFrom,
      dateTo,
      search,
      organizerId,
      sortBy = 'date',
      sortOrder = 'ASC'
    } = req.query;
    
    const offset = (page - 1) * limit;
    
    // Build where conditions
    const where = {
      visibility: 'public'
    };
    
    if (category) where.category = category;
    if (status) where.status = status;
    if (location) where.location = { [Op.iLike]: `%${location}%` };
    if (organizerId) where.organizerId = organizerId;
    
    // Date range filter
    if (dateFrom || dateTo) {
      where.date = {};
      if (dateFrom) where.date[Op.gte] = new Date(dateFrom);
      if (dateTo) where.date[Op.lte] = new Date(dateTo);
    }
    
    // Search filter
    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } },
        { category: { [Op.iLike]: `%${search}%` } },
        { tags: { [Op.contains]: [search] } }
      ];
    }
    
    // Get events with organizer info
    const { count, rows: events } = await Event.findAndCountAll({
      where,
      include: [
        {
          model: User,
          as: 'organizer',
          attributes: ['id', 'username', 'email', 'avatar', 'organization']
        }
      ],
      order: [[sortBy, sortOrder]],
      limit: parseInt(limit),
      offset: parseInt(offset),
      distinct: true
    });
    
    res.json({
      status: 'success',
      data: {
        events,
        pagination: {
          total: count,
          page: parseInt(page),
          pages: Math.ceil(count / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error fetching events'
    });
  }
};

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
exports.getEvent = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id, {
      include: [
        {
          model: User,
          as: 'organizer',
          attributes: ['id', 'username', 'email', 'avatar', 'organization', 'bio']
        },
        {
          model: Registration,
          as: 'registrations',
          include: [
            {
              model: User,
              attributes: ['id', 'username', 'email', 'avatar']
            }
          ],
          limit: 10
        }
      ]
    });
    
    if (!event) {
      return res.status(404).json({
        status: 'error',
        message: 'Event not found'
      });
    }
    
    // Check if user is registered
    let isRegistered = false;
    if (req.user) {
      const registration = await Registration.findOne({
        where: {
          eventId: event.id,
          userId: req.user.id
        }
      });
      isRegistered = !!registration;
    }
    
    res.json({
      status: 'success',
      data: {
        event: {
          ...event.toJSON(),
          isRegistered
        }
      }
    });
  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error fetching event'
    });
  }
};

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private (Organizer/Admin)
exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    
    if (!event) {
      return res.status(404).json({
        status: 'error',
        message: 'Event not found'
      });
    }
    
    // Check if user is organizer or admin
    if (event.organizerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to update this event'
      });
    }
    
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        errors: errors.array()
      });
    }
    
    // Update event
    await event.update(req.body);
    
    // Handle image upload
    if (req.file) {
      event.image = `/uploads/${req.file.filename}`;
      await event.save();
    }
    
    // Emit socket event
    const io = req.app.get('socketio');
    io.to(`event-${event.id}`).emit('event-updated', event);
    
    res.json({
      status: 'success',
      data: {
        event
      }
    });
  } catch (error) {
    console.error('Update event error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error updating event'
    });
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private (Organizer/Admin)
exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    
    if (!event) {
      return res.status(404).json({
        status: 'error',
        message: 'Event not found'
      });
    }
    
    // Check if user is organizer or admin
    if (event.organizerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to delete this event'
      });
    }
    
    // Check if there are registrations
    const registrationCount = await Registration.count({
      where: { eventId: event.id }
    });
    
    if (registrationCount > 0 && req.user.role !== 'admin') {
      return res.status(400).json({
        status: 'error',
        message: 'Cannot delete event with existing registrations'
      });
    }
    
    await event.destroy();
    
    // Emit socket event
    const io = req.app.get('socketio');
    io.emit('event-deleted', { id: event.id });
    
    res.json({
      status: 'success',
      message: 'Event deleted successfully'
    });
  } catch (error) {
    console.error('Delete event error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error deleting event'
    });
  }
};

// @desc    Register for event
// @route   POST /api/events/:id/register
// @access  Private
exports.registerForEvent = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    
    if (!event) {
      return res.status(404).json({
        status: 'error',
        message: 'Event not found'
      });
    }
    
    // Check event status
    if (event.status !== 'upcoming') {
      return res.status(400).json({
        status: 'error',
        message: `Cannot register for event with status: ${event.status}`
      });
    }
    
    // Check registration deadline
    if (event.registrationDeadline && new Date() > new Date(event.registrationDeadline)) {
      return res.status(400).json({
        status: 'error',
        message: 'Registration deadline has passed'
      });
    }
    
    // Check if event is full
    if (event.maxParticipants && event.currentParticipants >= event.maxParticipants) {
      return res.status(400).json({
        status: 'error',
        message: 'Event is full'
      });
    }
    
    // Check if already registered
    const existingRegistration = await Registration.findOne({
      where: {
        eventId: event.id,
        userId: req.user.id
      }
    });
    
    if (existingRegistration) {
      return res.status(400).json({
        status: 'error',
        message: 'Already registered for this event'
      });
    }
    
    const { ticketType = 'general', quantity = 1, dietaryRequirements, specialRequests } = req.body;
    
    // Calculate total price
    const totalPrice = event.price * quantity;
    
    // Create registration
    const registration = await Registration.create({
      eventId: event.id,
      userId: req.user.id,
      registrationCode: generateRegistrationCode(),
      ticketType,
      quantity,
      totalPrice,
      dietaryRequirements,
      specialRequests,
      paymentStatus: event.price > 0 ? 'pending' : 'paid'
    });
    
    // Update event participant count
    event.currentParticipants += quantity;
    await event.save();
    
    // Emit real-time update
    const io = req.app.get('socketio');
    io.to(`event-${event.id}`).emit('registration-created', {
      eventId: event.id,
      registration,
      currentParticipants: event.currentParticipants,
      maxParticipants: event.maxParticipants
    });
    
    // Send notification to organizer
    io.to(`user-${event.organizerId}`).emit('new-registration', {
      eventId: event.id,
      eventTitle: event.title,
      userName: req.user.username,
      registrationId: registration.id
    });
    
    res.status(201).json({
      status: 'success',
      data: {
        registration
      }
    });
  } catch (error) {
    console.error('Register for event error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error registering for event'
    });
  }
};

// @desc    Get event registrations
// @route   GET /api/events/:id/registrations
// @access  Private (Organizer/Admin)
exports.getEventRegistrations = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    
    if (!event) {
      return res.status(404).json({
        status: 'error',
        message: 'Event not found'
      });
    }
    
    // Check if user is organizer or admin
    if (event.organizerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to view registrations'
      });
    }
    
    const { page = 1, limit = 20, status } = req.query;
    const offset = (page - 1) * limit;
    
    const where = { eventId: event.id };
    if (status) where.status = status;
    
    const { count, rows: registrations } = await Registration.findAndCountAll({
      where,
      include: [
        {
          model: User,
          attributes: ['id', 'username', 'email', 'avatar', 'phone']
        }
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
    
    res.json({
      status: 'success',
      data: {
        registrations,
        pagination: {
          total: count,
          page: parseInt(page),
          pages: Math.ceil(count / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get registrations error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error fetching registrations'
    });
  }
};