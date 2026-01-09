const roleMiddleware = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'Not authenticated'
      });
    }
    
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: `Role ${req.user.role} is not authorized to access this resource`
      });
    }
    
    next();
  };
};

const isOrganizer = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      status: 'error',
      message: 'Not authenticated'
    });
  }
  
  if (req.user.role !== 'organizer' && req.user.role !== 'admin') {
    return res.status(403).json({
      status: 'error',
      message: 'Only organizers can access this resource'
    });
  }
  
  next();
};

const isAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      status: 'error',
      message: 'Not authenticated'
    });
  }
  
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      status: 'error',
      message: 'Only administrators can access this resource'
    });
  }
  
  next();
};

module.exports = {
  roleMiddleware,
  isOrganizer,
  isAdmin
};