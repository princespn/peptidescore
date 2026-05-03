const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  index: { type: Number },
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [200, 'Product name cannot exceed 200 characters']
  },
  rating: {
    type: Number,
    min: [0, 'Rating cannot be negative'],
    max: [5, 'Rating cannot exceed 5'],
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
  oldest: {
    type: Date,
    default: null
  },
  latest: {
    type: Date,
    default: Date.now
  },
  count: {
    type: Number,
    min: [0, 'Count cannot be negative'],
    default: 0
  },
  result: { type: mongoose.Schema.Types.ObjectId, ref: "Result" } 
}, {
  timestamps: true // Adds createdAt and updatedAt fields
});

// Indexes for better query performance
productSchema.index({ name: 1 });
productSchema.index({ rating: -1 });
productSchema.index({ latest: -1 });

// Instance method to get public product data
productSchema.methods.getPublicData = function () {
  return {
    index:this.index,
    id: this._id,
    name: this.name,
    rating: this.rating,
    avg: this.avg,
    min: this.min,
    max: this.max,
    oldest: this.oldest,
    latest: this.latest,
    count: this.count,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt
  };
};

// Static method to find products by rating range
productSchema.statics.findByRatingRange = function (minRating, maxRating) {
  return this.find({
    rating: { $gte: minRating, $lte: maxRating }
  });
};

// Static method to get top rated products
productSchema.statics.getTopRated = function (limit = 10) {
  return this.find()
    .sort({ rating: -1 })
    .limit(limit);
};

// Pre-save middleware to validate min/max relationship
productSchema.pre('save', function (next) {
  if (this.min > this.max) {
    return next(new Error('Minimum value cannot be greater than maximum value'));
  }
  next();
});

// Pre-save middleware to update latest date when modified
productSchema.pre('save', function (next) {
  if (this.isModified() && !this.isNew) {
    this.latest = new Date();
  }
  next();
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product; 