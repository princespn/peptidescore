const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['science', 'history', 'technology', 'ai', 'books'],
    lowercase: true,
    trim: true
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  body: {
    type: String,
    required: [true, 'Body content is required'],
    trim: true
  },
  imageURL: {
    type: String,
    trim: true,
    validate: {
      validator: function(v) {
        if (!v) return true; // Allow empty/null values
        return /^https?:\/\/.+/i.test(v);
      },
      message: 'Please provide a valid image URL'
    }
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'published'
  },
  views: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Indexes for better query performance
contentSchema.index({ category: 1, status: 1 });
contentSchema.index({ author: 1 });
contentSchema.index({ createdAt: -1 });

// Static method to find by category
contentSchema.statics.findByCategory = function(category, options = {}) {
  const query = { 
    category: category.toLowerCase(),
    status: 'published'
  };
  
  return this.find(query)
    .populate('author', 'avatar')
    .sort(options.sort || { createdAt: -1 })
    .limit(options.limit || 0)
    .skip(options.skip || 0);
};

// Instance method to increment views
contentSchema.methods.incrementViews = function() {
  this.views += 1;
  return this.save();
};

// Virtual for excerpt
contentSchema.virtual('excerpt').get(function() {
  return this.body.substring(0, 150) + (this.body.length > 150 ? '...' : '');
});

// Ensure virtual fields are serialized
contentSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('Content', contentSchema);
