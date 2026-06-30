const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const {
  submitProperty,
  getMyProperties,
  getPropertyById,
  getAllProperties,
  verifyProperty,
} = require('../controllers/property.controller');

// Borrower routes
router.post('/', authenticate, authorize('borrower'), submitProperty);
router.get('/my', authenticate, authorize('borrower'), getMyProperties);

// Shared authenticated routes
router.get('/:id', authenticate, getPropertyById);

// Admin/Staff/Super Admin routes
router.get('/', authenticate, authorize('super-admin', 'admin', 'staff'), getAllProperties);
router.put('/:id/verify', authenticate, authorize('super-admin', 'admin'), verifyProperty);

module.exports = router;
