const mongoose = require('mongoose');

const vendorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Vendor name is required'],
    trim: true,
    maxlength: [200, 'Vendor name cannot exceed 200 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'Vendor description cannot exceed 1000 characters']
  },
  rating: {
    type: Number,
    min: [0, 'Rating cannot be negative'],
    max: [5, 'Rating cannot exceed 5'],
    default: 0
  },
  count: {
    type: Number,
    min: [0, 'Count cannot be negative'],
    default: 0
  },
  avg: {
    type: Number,
    min: [0, 'Average cannot be negative'],
    default: 0
  },
  min: {
    type: Number,
    min: [0, 'Minimum value cannot be negative'],
    default: 0
  },
  max: {
    type: Number,
    min: [0, 'Maximum value cannot be negative'],
    default: 0
  },
  from: {
    type: Date,
    default: null
  },
  latest: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true // Adds createdAt and updatedAt fields
});

// Indexes for better query performance
vendorSchema.index({ name: 1 });
vendorSchema.index({ rating: -1 });
vendorSchema.index({ latest: -1 });

// Instance method to get public vendor data
vendorSchema.methods.getPublicData = function() {
  return {
    id: this._id,
    name: this.name,
    description: this.description,
    rating: this.rating,
    count: this.count,
    avg: this.avg,
    min: this.min,
    max: this.max,
    from: this.from,
    latest: this.latest,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt
  };
};

// Static method to get top rated vendors
vendorSchema.statics.getTopRated = function(limit = 10) {
  return this.find()
    .sort({ rating: -1 })
    .limit(limit);
};

// Pre-save middleware to validate min/max relationship
vendorSchema.pre('save', function(next) {
  if (this.min > this.max) {
    return next(new Error('Minimum value cannot be greater than maximum value'));
  }
  next();
});

// Pre-save middleware to update latest date when modified
vendorSchema.pre('save', function(next) {
  if (this.isModified() && !this.isNew) {
    this.latest = new Date();
  }
  next();
});

const Vendor = mongoose.model('Vendor', vendorSchema);

module.exports = Vendor; 