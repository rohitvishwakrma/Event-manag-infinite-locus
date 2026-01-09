const User = require('../models/User');
const Event = require('../models/Event');
const Registration = require('../models/Registration');
const { validationResult } = require('express-validator');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password', 'refreshToken'] }
    });
    
    res.json({
      status: 'success',
      data: {
        user
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error fetching profile'
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        errors: errors.array()
      });
    }
    
    const { username, email, bio, phone, organization } = req.body;
    const user = await User.findByPk(req.user.id);
    
    // Check if email/username already exists (excluding current user)
    if (email && email !== user.email) {
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({
          status: 'error',
          message: 'Email already in use'
        });
      }
    }
    
    if (username && username !== user.username) {
      const existingUser = await User.findOne({ where: { username } });
      if (existingUser) {
        return res.status(400).json({
          status: 'error',
          message: 'Username already taken'
        });
      }
    }
    
    // Handle avatar upload
    if (req.file) {
      user.avatar = `/uploads/${req.file.filename}`;
    }
    
    // Update user fields
    const updatedFields = {};
    if (username) updatedFields.username = username;
    if (email) updatedFields.email = email;
    if (bio !== undefined) updatedFields.bio = bio;
    if (phone !== undefined) updatedFields.phone = phone;
    if (organization !== undefined) updatedFields.organization = organization;
    
    await user.update(updatedFields);
    
    res.json({
      status: 'success',
      data: {
        user: user.toJSON()
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error updating profile'
    });
  }
};

// @desc    Change password
// @route   PUT /api/users/change-password
// @access  Private
exports.changePassword = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        errors: errors.array()
      });
    }
    
    const { currentPassword, newPassword } = req.body;
    const user = await User.findByPk(req.user.id);
    
    // Verify current password
    const isPasswordValid = await user.comparePassword(currentPassword);
    if (!isPasswordValid) {
      return res.status(401).json({
        status: 'error',
        message: 'Current password is incorrect'
      });
    }
    
    // Update password
    user.password = newPassword;
    user.passwordChangedAt = new Date();
    await user.save();
    
    res.json({
      status: 'success',
      message: 'Password updated successfully'
    });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error changing password'
    });
  }
};

// @desc    Get user events (organized)
// @route   GET /api/users/events
// @access  Private
exports.getUserEvents = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const offset = (page - 1) * limit;
    
    const where = { organizerId: req.user.id };
    if (status) where.status = status;
    
    const { count, rows: events } = await Event.findAndCountAll({
      where,
      include: [
        {
          model: Registration,
          attributes: ['id', 'status']
        }
      ],
      order: [['date', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
    
    // Calculate statistics
    const stats = {
      total: count,
      upcoming: await Event.count({
        where: { ...where, status: 'upcoming' }
      }),
      ongoing: await Event.count({
        where: { ...where, status: 'ongoing' }
      }),
      completed: await Event.count({
        where: { ...where, status: 'completed' }
      })
    };
    
    res.json({
      status: 'success',
      data: {
        events,
        stats,
        pagination: {
          total: count,
          page: parseInt(page),
          pages: Math.ceil(count / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get user events error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error fetching user events'
    });
  }
};

// @desc    Get user registrations
// @route   GET /api/users/registrations
// @access  Private
exports.getUserRegistrations = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const offset = (page - 1) * limit;
    
    const where = { userId: req.user.id };
    if (status) where.status = status;
    
    const { count, rows: registrations } = await Registration.findAndCountAll({
      where,
      include: [
        {
          model: Event,
          include: [
            {
              model: User,
              as: 'organizer',
              attributes: ['id', 'username', 'organization', 'avatar']
            }
          ]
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
    console.error('Get user registrations error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error fetching registrations'
    });
  }
};

// @desc    Get dashboard statistics
// @route   GET /api/users/dashboard-stats
// @access  Private
exports.getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;
    
    let stats = {};
    
    if (userRole === 'organizer' || userRole === 'admin') {
      // Organizer stats
      const [events, registrations, revenue] = await Promise.all([
        Event.findAll({
          where: { organizerId: userId },
          attributes: ['status', [sequelize.fn('COUNT', sequelize.col('id')), 'count']],
          group: ['status']
        }),
        Registration.findAll({
          include: [{
            model: Event,
            where: { organizerId: userId },
            attributes: []
          }],
          attributes: [
            'status',
            [sequelize.fn('COUNT', sequelize.col('Registration.id')), 'count'],
            [sequelize.fn('SUM', sequelize.col('totalPrice')), 'revenue']
          ],
          group: ['status']
        }),
        Registration.sum('totalPrice', {
          include: [{
            model: Event,
            where: { organizerId: userId },
            attributes: []
          }],
          where: { paymentStatus: 'paid' }
        })
      ]);
      
      stats = {
        events: events.reduce((acc, curr) => {
          acc[curr.status] = parseInt(curr.get('count'));
          return acc;
        }, {}),
        registrations: registrations.reduce((acc, curr) => {
          acc[curr.status] = {
            count: parseInt(curr.get('count')),
            revenue: parseFloat(curr.get('revenue') || 0)
          };
          return acc;
        }, {}),
        totalRevenue: revenue || 0
      };
    } else {
      // Regular user stats
      const [upcomingRegistrations, pastRegistrations, upcomingEvents] = await Promise.all([
        Registration.count({
          where: { userId },
          include: [{
            model: Event,
            where: { status: 'upcoming' }
          }]
        }),
        Registration.count({
          where: { userId },
          include: [{
            model: Event,
            where: { status: 'completed' }
          }]
        }),
        Event.count({
          where: {
            status: 'upcoming',
            date: { [Op.gt]: new Date() }
          }
        })
      ]);
      
      stats = {
        upcomingRegistrations,
        pastRegistrations,
        upcomingEvents
      };
    }
    
    res.json({
      status: 'success',
      data: {
        stats
      }
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error fetching dashboard stats'
    });
  }
};