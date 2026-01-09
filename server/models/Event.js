const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Event = sequelize.define('Event', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: false,
    validate: {
      len: [3, 200]
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  endDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  location: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  venue: {
    type: DataTypes.STRING(255),
    defaultValue: null
  },
  coordinates: {
    type: DataTypes.JSON,
    defaultValue: null
  },
  category: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  subcategory: {
    type: DataTypes.STRING(50),
    defaultValue: null
  },
  image: {
    type: DataTypes.STRING,
    defaultValue: null
  },
  maxParticipants: {
    type: DataTypes.INTEGER,
    defaultValue: null
  },
  currentParticipants: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  registrationDeadline: {
    type: DataTypes.DATE,
    defaultValue: null
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  currency: {
    type: DataTypes.STRING(3),
    defaultValue: 'USD'
  },
  status: {
    type: DataTypes.ENUM('draft', 'upcoming', 'ongoing', 'completed', 'cancelled'),
    defaultValue: 'draft'
  },
  visibility: {
    type: DataTypes.ENUM('public', 'private', 'unlisted'),
    defaultValue: 'public'
  },
  tags: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  requirements: {
    type: DataTypes.TEXT,
    defaultValue: null
  },
  whatToBring: {
    type: DataTypes.TEXT,
    defaultValue: null
  },
  contactEmail: {
    type: DataTypes.STRING(100),
    defaultValue: null
  },
  contactPhone: {
    type: DataTypes.STRING(20),
    defaultValue: null
  },
  website: {
    type: DataTypes.STRING(255),
    defaultValue: null
  },
  socialLinks: {
    type: DataTypes.JSON,
    defaultValue: {}
  },
  metadata: {
    type: DataTypes.JSON,
    defaultValue: {}
  }
}, {
  timestamps: true,
  tableName: 'events',
  indexes: [
    {
      fields: ['date']
    },
    {
      fields: ['category']
    },
    {
      fields: ['status']
    },
    // Removed organizerId index because the column does not exist in the model
  ]
});

module.exports = Event;