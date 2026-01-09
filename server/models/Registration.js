const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Registration = sequelize.define('Registration', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  registrationCode: {
    type: DataTypes.STRING(20),
    unique: true,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('pending', 'confirmed', 'waitlisted', 'cancelled', 'attended', 'no_show'),
    defaultValue: 'confirmed'
  },
  ticketType: {
    type: DataTypes.STRING(50),
    defaultValue: 'general'
  },
  quantity: {
    type: DataTypes.INTEGER,
    defaultValue: 1
  },
  totalPrice: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  paymentStatus: {
    type: DataTypes.ENUM('pending', 'paid', 'refunded', 'failed'),
    defaultValue: 'pending'
  },
  paymentId: {
    type: DataTypes.STRING(100),
    defaultValue: null
  },
  dietaryRequirements: {
    type: DataTypes.STRING(100),
    defaultValue: null
  },
  specialRequests: {
    type: DataTypes.TEXT,
    defaultValue: null
  },
  checkInTime: {
    type: DataTypes.DATE,
    defaultValue: null
  },
  checkOutTime: {
    type: DataTypes.DATE,
    defaultValue: null
  },
  metadata: {
    type: DataTypes.JSON,
    defaultValue: {}
  }
}, {
  timestamps: true,
  tableName: 'registrations',
  indexes: [
    // Removed eventId index because the column does not exist in the model
    // Removed userId index because the column does not exist in the model
    {
      fields: ['registrationCode']
    },
    {
      fields: ['status']
    }
  ]
});

module.exports = Registration;