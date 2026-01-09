const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: process.env.EMAIL_PORT === 465,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  }

  // Send email
  async sendEmail(options) {
    try {
      const mailOptions = {
        from: `"EventHub" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
        to: options.to,
        subject: options.subject,
        text: options.text,
        html: options.html,
        attachments: options.attachments
      };

      const info = await this.transporter.sendMail(mailOptions);
      console.log('Email sent:', info.messageId);
      return info;
    } catch (error) {
      console.error('Email sending error:', error);
      throw error;
    }
  }

  // Send registration confirmation
  async sendRegistrationConfirmation(user, event, registration) {
    const subject = `Registration Confirmed: ${event.title}`;
    
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .ticket { background: white; border: 2px dashed #667eea; padding: 20px; margin: 20px 0; border-radius: 10px; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎉 Registration Confirmed!</h1>
          </div>
          <div class="content">
            <p>Hello ${user.username},</p>
            <p>Your registration for <strong>${event.title}</strong> has been confirmed!</p>
            
            <div class="ticket">
              <h3>🎟️ Your Ticket Details</h3>
              <p><strong>Event:</strong> ${event.title}</p>
              <p><strong>Date:</strong> ${new Date(event.date).toLocaleString()}</p>
              <p><strong>Location:</strong> ${event.location}</p>
              <p><strong>Registration Code:</strong> <code>${registration.registrationCode}</code></p>
              <p><strong>Ticket Type:</strong> ${registration.ticketType}</p>
              <p><strong>Quantity:</strong> ${registration.quantity}</p>
            </div>
            
            <p>Please keep this email for your records and bring your registration code to the event.</p>
            
            <p>Need help or have questions? Contact the organizer at ${event.contactEmail || 'N/A'}</p>
            
            <p>Best regards,<br>The EventHub Team</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} EventHub. All rights reserved.</p>
            <p>This is an automated email, please do not reply.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const text = `
      Registration Confirmed: ${event.title}
      
      Hello ${user.username},
      
      Your registration for "${event.title}" has been confirmed!
      
      Ticket Details:
      - Event: ${event.title}
      - Date: ${new Date(event.date).toLocaleString()}
      - Location: ${event.location}
      - Registration Code: ${registration.registrationCode}
      - Ticket Type: ${registration.ticketType}
      - Quantity: ${registration.quantity}
      
      Please keep this email for your records and bring your registration code to the event.
      
      Need help or have questions? Contact the organizer at ${event.contactEmail || 'N/A'}
      
      Best regards,
      The EventHub Team
    `;

    return this.sendEmail({
      to: user.email,
      subject,
      text,
      html
    });
  }

  // Send event reminder
  async sendEventReminder(user, event) {
    const subject = `Reminder: ${event.title} is tomorrow!`;
    
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .event-details { background: white; padding: 20px; margin: 20px 0; border-radius: 10px; border-left: 4px solid #f5576c; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>⏰ Event Reminder</h1>
          </div>
          <div class="content">
            <p>Hello ${user.username},</p>
            <p>Just a friendly reminder that <strong>${event.title}</strong> is happening tomorrow!</p>
            
            <div class="event-details">
              <h3>📅 Event Details</h3>
              <p><strong>Date & Time:</strong> ${new Date(event.date).toLocaleString()}</p>
              <p><strong>Location:</strong> ${event.location}</p>
              <p><strong>What to Bring:</strong> ${event.whatToBring || 'Nothing required'}</p>
              ${event.requirements ? `<p><strong>Requirements:</strong> ${event.requirements}</p>` : ''}
            </div>
            
            <p>We're excited to see you there! Don't forget to bring your registration confirmation.</p>
            
            <p>Best regards,<br>The EventHub Team</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} EventHub. All rights reserved.</p>
            <p>This is an automated email, please do not reply.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    return this.sendEmail({
      to: user.email,
      subject,
      html
    });
  }

  // Send password reset email
  async sendPasswordReset(user, resetToken) {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
    
    const subject = 'Reset Your EventHub Password';
    
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .button { display: inline-block; background: #4facfe; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🔐 Password Reset</h1>
          </div>
          <div class="content">
            <p>Hello ${user.username},</p>
            <p>You requested to reset your password. Click the button below to create a new password:</p>
            
            <p style="text-align: center;">
              <a href="${resetUrl}" class="button">Reset Password</a>
            </p>
            
            <p>This link will expire in 1 hour. If you didn't request a password reset, please ignore this email.</p>
            
            <p>Best regards,<br>The EventHub Team</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} EventHub. All rights reserved.</p>
            <p>This is an automated email, please do not reply.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    return this.sendEmail({
      to: user.email,
      subject,
      html
    });
  }
}

module.exports = new EmailService();