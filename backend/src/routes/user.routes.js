const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const {
  getAllUsers,
  getUserById,
  updateUserStatus,
  updateProfile,
} = require('../controllers/user.controller');

// Profile routes (any authenticated user)
router.put('/profile', authenticate, updateProfile);

// Admin/Super Admin management routes
router.get('/', authenticate, authorize('super-admin', 'admin'), getAllUsers);
router.get('/:id', authenticate, authorize('super-admin', 'admin'), getUserById);
router.put('/:id/status', authenticate, authorize('super-admin', 'admin'), updateUserStatus);

module.exports = router;
