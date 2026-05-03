const mongoose = require('mongoose');

const productTestSchema = new mongoose.Schema({
  testDate: {
    type: Date,
    default: Date.now
  },
  receivedDate: {
    type: Date,
    default: Date.now
  },
  productName: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [200, 'Product name cannot exceed 200 characters']
  },
  vendorName: {
    type: String,
    required: [true, 'Vendor name is required'],
    trim: true,
    maxlength: [200, 'Vendor name cannot exceed 200 characters']
  },
  identifier: {
    type: String,
    trim: true,
    maxlength: [100, 'Identifier cannot exceed 100 characters']
  },
  totalSamples: {
    type: Number,
    min: [0, 'Total samples cannot be negative'],
    default: 0
  },
  purityScore: {
    type: Number,
    min: [0, 'Purity score cannot be negative'],
    default: 0
  },
  quantity: {
    type: Number,
    min: [0, 'Quantity cannot be negative'],
    default: 0
  },
  certificate: {
    type: String,
    trim: true,
    maxlength: [100, 'Certificate cannot exceed 100 characters']
  },
  testScore: {
    type: Number,
    min: [0, 'Test score cannot be negative'],
    default: 0
  },
  label: {
    type: String,
    trim: true,
    maxlength: [100, 'Label cannot exceed 100 characters']
  },
  tested: {
    type: String,
    trim: true,
    maxlength: [100, 'Tested value cannot exceed 100 characters']
  },
  difference: {
    type: String,
    trim: true,
    maxlength: [50, 'Difference cannot exceed 50 characters']
  },
  purity: {
    type: String,
    trim: true,
    maxlength: [50, 'Purity cannot exceed 50 characters']
  },
  batchId: {
    type: String,
    trim: true,
    maxlength: [100, 'Batch ID cannot exceed 100 characters']
  },
  container: {
    type: String,
    trim: true,
    maxlength: [200, 'Container cannot exceed 200 characters']
  },
  testedAt: {
    type: String,
    trim: true,
    maxlength: [100, 'Tested At cannot exceed 100 characters']
  },
  sentBy: {
    type: String,
    trim: true,
    maxlength: [100, 'Sent By cannot exceed 100 characters']
  }
}, {
  timestamps: true // Adds createdAt and updatedAt fields
});

// Indexes for better query performance
productTestSchema.index({ testDate: -1 });
productTestSchema.index({ vendorName: 1 });
productTestSchema.index({ productName: 1 });
productTestSchema.index({ testScore: -1 });

// Instance method to get public test data
productTestSchema.methods.getPublicData = function() {
  return {
    id: this._id,
    testDate: this.testDate,
    receivedDate: this.receivedDate,
    productName: this.productName,
    vendorName: this.vendorName,
    identifier: this.identifier,
    totalSamples: this.totalSamples,
    purityScore: this.purityScore,
    quantity: this.quantity,
    certificate: this.certificate,
    testScore: this.testScore,
    label: this.label,
    tested: this.tested,
    difference: this.difference,
    purity: this.purity,
    batchId: this.batchId,
    container: this.container,
    testedAt: this.testedAt,
    sentBy: this.sentBy,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt
  };
};

// Static method to find tests by vendor
productTestSchema.statics.findByVendor = function(vendorName) {
  return this.find({
    vendorName: new RegExp(vendorName, 'i')
  });
};

// Static method to find tests by product
productTestSchema.statics.findByProduct = function(productName) {
  return this.find({
    productName: new RegExp(productName, 'i')
  });
};

// Static method to get recent tests
productTestSchema.statics.getRecentTests = function(limit = 10) {
  return this.find()
    .sort({ testDate: -1 })
    .limit(limit);
};

const ProductTest = mongoose.model('ProductTest', productTestSchema);

module.exports = ProductTest; 