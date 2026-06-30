const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String },
    propertyType: {
      type: String,
      enum: ['residential', 'commercial', 'industrial', 'agricultural', 'plot'],
      required: true,
    },
    address: {
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
      country: { type: String, default: 'India' },
    },
    area: {
      value: { type: Number, required: true },
      unit: { type: String, enum: ['sqft', 'sqm', 'acres', 'cents'], default: 'sqft' },
    },
    marketValue: { type: Number }, // Self-declared
    aiValuation: {
      estimatedValue: { type: Number },
      valuationDate: { type: Date },
      confidence: { type: Number }, // 0-100 confidence score
      factors: {
        locationScore: Number,
        marketTrendScore: Number,
        conditionScore: Number,
        infrastructureScore: Number,
      },
    },
    documents: [
      {
        documentType: {
          type: String,
          enum: ['title-deed', 'encumbrance-cert', 'tax-receipt', 'survey-plan', 'photos', 'other'],
        },
        fileName: String,
        filePath: String,
        uploadedAt: { type: Date, default: Date.now },
        verifiedAt: Date,
        verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        status: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' },
      },
    ],
    images: [
      {
        url: String,
        caption: String,
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    verificationStatus: {
      type: String,
      enum: ['pending', 'under-review', 'verified', 'rejected'],
      default: 'pending',
    },
    verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    verifiedAt: { type: Date },
    rejectionReason: { type: String },
    isCollateral: { type: Boolean, default: false },
    collateralForLoan: { type: mongoose.Schema.Types.ObjectId, ref: 'LoanApplication' },
    yearBuilt: { type: Number },
    bedrooms: { type: Number },
    bathrooms: { type: Number },
    furnishingStatus: { type: String, enum: ['furnished', 'semi-furnished', 'unfurnished'] },
    ownership: { type: String, enum: ['freehold', 'leasehold', 'cooperative'] },
  },
  { timestamps: true }
);

const Property = mongoose.model('Property', propertySchema);
module.exports = Property;
