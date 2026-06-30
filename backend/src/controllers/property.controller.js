const Property = require('../models/Property');
const Notification = require('../models/Notification');
const { estimatePropertyValue } = require('../services/property-valuation.service');

/**
 * @desc    Submit a new property for verification
 * @route   POST /api/properties
 * @access  Borrower
 */
const submitProperty = async (req, res) => {
  const { title, description, propertyType, address, area, marketValue, yearBuilt, bedrooms, bathrooms, furnishingStatus, ownership } = req.body;
  const owner = req.user._id;

  const property = await Property.create({
    owner,
    title,
    description,
    propertyType,
    address,
    area,
    marketValue,
    yearBuilt,
    bedrooms,
    bathrooms,
    furnishingStatus,
    ownership,
    verificationStatus: 'pending',
  });

  // Calculate an initial AI valuation on submission
  try {
    const aiValuation = await estimatePropertyValue(property);
    property.aiValuation = {
      estimatedValue: aiValuation.estimatedValue,
      valuationDate: aiValuation.valuationDate,
      confidence: aiValuation.confidence,
      factors: aiValuation.factors,
    };
    await property.save();
  } catch (err) {
    console.error('Error during automatic AI property valuation:', err);
  }

  res.status(201).json({
    success: true,
    message: 'Property details submitted successfully and AI evaluation generated.',
    property,
  });
};

/**
 * @desc    Get borrower's own properties
 * @route   GET /api/properties/my
 * @access  Borrower
 */
const getMyProperties = async (req, res) => {
  const properties = await Property.find({ owner: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, properties });
};

/**
 * @desc    Get property by ID
 * @route   GET /api/properties/:id
 * @access  Private (Owner or Admin/Staff/Super Admin)
 */
const getPropertyById = async (req, res) => {
  const property = await Property.findById(req.params.id).populate('owner', 'firstName lastName email phone');
  if (!property) {
    return res.status(404).json({ success: false, message: 'Property not found.' });
  }

  // Check if owner or admin
  const isOwner = property.owner._id.toString() === req.user._id.toString();
  const isAdmin = ['super-admin', 'admin', 'staff'].includes(req.user.role);

  if (!isOwner && !isAdmin) {
    return res.status(403).json({ success: false, message: 'Unauthorized access.' });
  }

  res.json({ success: true, property });
};

/**
 * @desc    Get all properties for review
 * @route   GET /api/properties
 * @access  Admin, Staff, Super Admin
 */
const getAllProperties = async (req, res) => {
  const { status } = req.query;
  const query = {};
  if (status) {
    query.verificationStatus = status;
  }

  const properties = await Property.find(query)
    .populate('owner', 'firstName lastName email phone')
    .sort({ createdAt: -1 });

  res.json({ success: true, properties });
};

/**
 * @desc    Verify or reject a property
 * @route   PUT /api/properties/:id/verify
 * @access  Admin
 */
const verifyProperty = async (req, res) => {
  const { status, rejectionReason } = req.body;
  if (!['verified', 'rejected', 'under-review'].includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid verification status.' });
  }

  const property = await Property.findById(req.params.id);
  if (!property) {
    return res.status(404).json({ success: false, message: 'Property not found.' });
  }

  property.verificationStatus = status;
  property.verifiedBy = req.user._id;
  property.verifiedAt = new Date();
  if (status === 'rejected') {
    property.rejectionReason = rejectionReason;
  } else {
    property.rejectionReason = undefined;
  }

  // If status is verified, re-calculate AI valuation if not already done or to keep it updated
  if (status === 'verified' && (!property.aiValuation || !property.aiValuation.estimatedValue)) {
    try {
      const aiValuation = await estimatePropertyValue(property);
      property.aiValuation = {
        estimatedValue: aiValuation.estimatedValue,
        valuationDate: aiValuation.valuationDate,
        confidence: aiValuation.confidence,
        factors: aiValuation.factors,
      };
    } catch (err) {
      console.error('Error during AI property valuation on verification:', err);
    }
  }

  await property.save();

  // Notify borrower
  await Notification.create({
    recipient: property.owner,
    type: status === 'verified' ? 'property-verified' : 'property-rejected',
    title: status === 'verified' ? 'Property Collateral Verified!' : 'Property Collateral Rejected',
    message: status === 'verified'
      ? `Your property "${property.title}" has been verified and is ready to be used as loan collateral.`
      : `Your property "${property.title}" was not verified. Reason: ${rejectionReason}`,
    priority: 'high',
  });

  res.json({ success: true, message: `Property verification status updated to ${status}.`, property });
};

module.exports = {
  submitProperty,
  getMyProperties,
  getPropertyById,
  getAllProperties,
  verifyProperty,
};
