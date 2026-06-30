const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    password: { type: String, required: true, minlength: 6, select: false },
    role: {
      type: String,
      enum: ['super-admin', 'admin', 'staff', 'borrower', 'lender'],
      required: true,
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'pending', 'suspended', 'rejected'],
      default: 'pending',
    },
    isVerified: { type: Boolean, default: false },
    isEmailVerified: { type: Boolean, default: false },
    profileImage: { type: String, default: null },
    address: {
      street: String,
      city: String,
      state: String,
      pincode: String,
      country: { type: String, default: 'India' },
    },
    dateOfBirth: { type: Date },
    gender: { type: String, enum: ['male', 'female', 'other'] },
    panNumber: { type: String, uppercase: true },
    aadharNumber: { type: String },
    // Borrower-specific fields
    cibilScore: { type: Number, min: 300, max: 900 },
    cibilReportDate: { type: Date },
    cibilStatus: {
      type: String,
      enum: ['not-checked', 'passed', 'failed', 'pending'],
      default: 'not-checked',
    },
    occupation: { type: String },
    annualIncome: { type: Number },
    // Lender-specific
    lenderLicense: { type: String },
    availableFunds: { type: Number, default: 0 },
    interestRateMin: { type: Number },
    interestRateMax: { type: Number },
    // Auth
    passwordResetToken: String,
    passwordResetExpires: Date,
    emailVerificationToken: String,
    lastLogin: Date,
    loginAttempts: { type: Number, default: 0 },
    lockUntil: Date,
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual: full name
userSchema.virtual('fullName').get(function () {
  return `${this.firstName} ${this.lastName}`;
});

// Pre-save: hash password
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Method: compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method: check if account is locked
userSchema.methods.isLocked = function () {
  return !!(this.lockUntil && this.lockUntil > Date.now());
};

const User = mongoose.model('User', userSchema);
module.exports = User;
