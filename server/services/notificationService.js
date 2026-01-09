const Notification = require('../models/Notification');
const User = require('../models/User');

class NotificationService {
  // Create notification
  async createNotification(userId, notificationData) {
    try {
      const notification = await Notification.create({
        userId,
        ...notificationData
      });
      
      // Emit socket event for real-time notification
      // This would be called from the controller with socket.io instance
      return notification;
    } catch (error) {
      console.error('Create notification error:', error);
      throw error;
    }
  }

  // Get user notifications
  async getUserNotifications(userId, options = {}) {
    try {
      const { page = 1, limit = 20, unreadOnly = false } = options;
      const offset = (page - 1) * limit;
      
      const where = { userId };
      if (unreadOnly) {
        where.isRead = false;
      }
      
      const { count, rows: notifications } = await Notification.findAndCountAll({
        where,
        order: [['createdAt', 'DESC']],
        limit: parseInt(limit),
        offset: parseInt(offset)
      });
      
      return {
        notifications,
        pagination: {
          total: count,
          page: parseInt(page),
          pages: Math.ceil(count / limit),
          limit: parseInt(limit)
        }
      };
    } catch (error) {
      console.error('Get notifications error:', error);
      throw error;
    }
  }

  // Mark notification as read
  async markAsRead(notificationId, userId) {
    try {
      const notification = await Notification.findOne({
        where: {
          id: notificationId,
          userId
        }
      });
      
      if (!notification) {
        throw new Error('Notification not found');
      }
      
      notification.isRead = true;
      notification.readAt = new Date();
      await notification.save();
      
      return notification;
    } catch (error) {
      console.error('Mark as read error:', error);
      throw error;
    }
  }

  // Mark all notifications as read
  async markAllAsRead(userId) {
    try {
      const result = await Notification.update(
        {
          isRead: true,
          readAt: new Date()
        },
        {
          where: {
            userId,
            isRead: false
          }
        }
      );
      
      return result[0]; // Number of affected rows
    } catch (error) {
      console.error('Mark all as read error:', error);
      throw error;
    }
  }

  // Delete notification
  async deleteNotification(notificationId, userId) {
    try {
      const notification = await Notification.findOne({
        where: {
          id: notificationId,
          userId
        }
      });
      
      if (!notification) {
        throw new Error('Notification not found');
      }
      
      await notification.destroy();
      return true;
    } catch (error) {
      console.error('Delete notification error:', error);
      throw error;
    }
  }

  // Create event notification for organizer
  async createOrganizerNotification(organizerId, event, type, extraData = {}) {
    const notificationTypes = {
      'new-registration': {
        title: 'New Registration',
        message: `New registration for "${event.title}"`
      },
      'event-reminder': {
        title: 'Event Reminder',
        message: `Your event "${event.title}" is starting soon`
      },
      'registration-update': {
        title: 'Registration Update',
        message: `Registration status updated for "${event.title}"`
      }
    };
    
    const notificationData = notificationTypes[type] || {
      title: 'Event Update',
      message: `Update for "${event.title}"`
    };
    
    return this.createNotification(organizerId, {
      ...notificationData,
      type: 'event',
      actionUrl: `/organizer/events/${event.id}`,
      metadata: {
        eventId: event.id,
        eventTitle: event.title,
        ...extraData
      }
    });
  }

  // Create user notification
  async createUserNotification(userId, type, data) {
    const notificationTypes = {
      'registration-confirmed': {
        title: 'Registration Confirmed',
        message: `Your registration for "${data.eventTitle}" has been confirmed`
      },
      'event-reminder': {
        title: 'Event Reminder',
        message: `Reminder: "${data.eventTitle}" is coming up soon`
      },
      'event-updated': {
        title: 'Event Updated',
        message: `"${data.eventTitle}" has been updated`
      },
      'event-cancelled': {
        title: 'Event Cancelled',
        message: `"${data.eventTitle}" has been cancelled`
      }
    };
    
    const notificationData = notificationTypes[type] || {
      title: 'Notification',
      message: 'You have a new notification'
    };
    
    return this.createNotification(userId, {
      ...notificationData,
      type,
      actionUrl: data.actionUrl || '/dashboard',
      metadata: data
    });
  }
}

module.exports = new NotificationService();