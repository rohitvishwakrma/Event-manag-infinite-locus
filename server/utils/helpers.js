// Generate random registration code
const generateRegistrationCode = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

// Format date
const formatDate = (date, format = 'en-US') => {
  return new Date(date).toLocaleDateString(format, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Calculate event duration
const calculateEventDuration = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const durationMs = end - start;
  
  const hours = Math.floor(durationMs / (1000 * 60 * 60));
  const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
};

// Validate email
const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Generate pagination metadata
const generatePagination = (page, limit, total) => {
  const totalPages = Math.ceil(total / limit);
  const hasNext = page < totalPages;
  const hasPrev = page > 1;
  
  return {
    page: parseInt(page),
    limit: parseInt(limit),
    total,
    totalPages,
    hasNext,
    hasPrev
  };
};

// Sanitize user input
const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove HTML tags
    .replace(/[&<>"']/g, (char) => {
      const escapeMap = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      };
      return escapeMap[char];
    });
};

// Calculate event statistics
const calculateEventStats = (event, registrations) => {
  const stats = {
    totalRegistrations: registrations.length,
    confirmed: registrations.filter(r => r.status === 'confirmed').length,
    waitlisted: registrations.filter(r => r.status === 'waitlisted').length,
    cancelled: registrations.filter(r => r.status === 'cancelled').length,
    attended: registrations.filter(r => r.status === 'attended').length,
    revenue: registrations
      .filter(r => r.paymentStatus === 'paid')
      .reduce((sum, r) => sum + parseFloat(r.totalPrice || 0), 0)
  };
  
  stats.attendanceRate = stats.totalRegistrations > 0 
    ? (stats.attended / stats.totalRegistrations * 100).toFixed(2) 
    : 0;
    
  return stats;
};

module.exports = {
  generateRegistrationCode,
  formatDate,
  calculateEventDuration,
  validateEmail,
  generatePagination,
  sanitizeInput,
  calculateEventStats
};