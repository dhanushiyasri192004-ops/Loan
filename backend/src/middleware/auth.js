const { verifyToken } = require('../config/jwt');
const User = require('../models/User');
const AuditLog = require('../models/AuditLog');

/**
 * Authenticate JWT token and attach user to request
 */
const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'No token provided. Access denied.' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'User not found. Invalid token.' });
    }

    if (user.status === 'suspended') {
      return res.status(403).json({ success: false, message: 'Your account has been suspended.' });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ success: false, message: 'Token expired. Please login again.' });
    }
    return res.status(401).json({ success: false, message: 'Invalid token.' });
  }
};

/**
 * Role-based access control middleware
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Required role(s): ${roles.join(', ')}`,
      });
    }
    next();
  };
};

/**
 * Audit logging middleware
 */
const auditLog = (action, module) => async (req, res, next) => {
  const originalSend = res.json.bind(res);
  res.json = async (data) => {
    if (res.statusCode < 400) {
      await AuditLog.create({
        actor: req.user?._id,
        actorRole: req.user?.role,
        action,
        module,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent'),
        status: 'success',
      }).catch(() => {});
    }
    return originalSend(data);
  };
  next();
};

module.exports = { authenticate, authorize, auditLog };
