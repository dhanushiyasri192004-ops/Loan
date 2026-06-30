const User = require('../models/User');

/**
 * @desc    Get all users (admin/super-admin only)
 * @route   GET /api/users
 * @access  Admin, Super Admin
 */
const getAllUsers = async (req, res) => {
  const { role, status } = req.query;
  const query = {};
  if (role) query.role = role;
  if (status) query.status = status;

  const users = await User.find(query).sort({ createdAt: -1 });
  res.json({ success: true, users });
};

/**
 * @desc    Get user by ID
 * @route   GET /api/users/:id
 * @access  Admin, Super Admin
 */
const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found.' });
  }
  res.json({ success: true, user });
};

/**
 * @desc    Update user status (block/unblock/approve)
 * @route   PUT /api/users/:id/status
 * @access  Admin, Super Admin
 */
const updateUserStatus = async (req, res) => {
  const { status } = req.body;
  if (!['active', 'inactive', 'suspended', 'rejected', 'pending'].includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid status.' });
  }

  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found.' });
  }

  // Prevent admin from updating super-admin or other admins if not super-admin
  if (user.role === 'super-admin' && req.user.role !== 'super-admin') {
    return res.status(403).json({ success: false, message: 'Unauthorized.' });
  }

  user.status = status;
  if (status === 'active') {
    user.isVerified = true;
  }
  await user.save();

  res.json({ success: true, message: `User status updated to ${status}.`, user });
};

/**
 * @desc    Update current user's profile
 * @route   PUT /api/users/profile
 * @access  Private (All Roles)
 */
const updateProfile = async (req, res) => {
  const {
    firstName,
    lastName,
    phone,
    address,
    dateOfBirth,
    gender,
    panNumber,
    aadharNumber,
    occupation,
    annualIncome,
    lenderLicense,
    availableFunds,
    interestRateMin,
    interestRateMax,
  } = req.body;

  const user = await User.findById(req.user._id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found.' });
  }

  // Update fields if provided
  if (firstName) user.firstName = firstName;
  if (lastName) user.lastName = lastName;
  if (phone) user.phone = phone;
  if (address) user.address = address;
  if (dateOfBirth) user.dateOfBirth = dateOfBirth;
  if (gender) user.gender = gender;
  if (panNumber) user.panNumber = panNumber;
  if (aadharNumber) user.aadharNumber = aadharNumber;
  
  // Role specific updates
  if (user.role === 'borrower') {
    if (occupation) user.occupation = occupation;
    if (annualIncome !== undefined) user.annualIncome = annualIncome;
  }

  if (user.role === 'lender') {
    if (lenderLicense) user.lenderLicense = lenderLicense;
    if (availableFunds !== undefined) user.availableFunds = availableFunds;
    if (interestRateMin !== undefined) user.interestRateMin = interestRateMin;
    if (interestRateMax !== undefined) user.interestRateMax = interestRateMax;
  }

  await user.save();

  res.json({ success: true, message: 'Profile updated successfully.', user });
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUserStatus,
  updateProfile,
};
