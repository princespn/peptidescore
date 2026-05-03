const Content = require('../models/Content');

// @desc    Get content by category
// @route   GET /api/content/:category
// @access  Public
const getContentByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    
    const content = await Content.findByCategory(category);
    
    // Format response to match requirements (title, description, imageURL)
    const formattedContent = content.map(item => ({
      id: item._id,
      title: item.title,
      description: item.description,
      imageURL: item.imageURL,
      createdAt: item.createdAt,
      author: item.author
    }));
    
    res.status(200).json({
      success: true,
      count: formattedContent.length,
      data: formattedContent
    });
  } catch (error) {
    console.error('Get content by category error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching content'
    });
  }
};

// @desc    Create new content
// @route   POST /api/content
// @access  Private (Admin only)
const createContent = async (req, res) => {
  try {
    const { category, title, description, body, imageURL } = req.body;
    
    const content = await Content.create({
      category,
      title,
      description,
      body,
      imageURL,
      author: req.user.id
    });
    
    await content.populate('author', 'avatar');
    
    res.status(201).json({
      success: true,
      message: 'Content created successfully',
      data: content
    });
  } catch (error) {
    console.error('Create content error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error creating content'
    });
  }
};

// @desc    Update content
// @route   PUT /api/content/:id
// @access  Private (Admin only)
const updateContent = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const content = await Content.findById(id);
    
    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found'
      });
    }
    
    // Update fields
    Object.keys(updates).forEach(key => {
      if (updates[key] !== undefined) {
        content[key] = updates[key];
      }
    });
    
    await content.save();
    await content.populate('author', 'avatar');
    
    res.status(200).json({
      success: true,
      message: 'Content updated successfully',
      data: content
    });
  } catch (error) {
    console.error('Update content error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating content'
    });
  }
};

// @desc    Delete content
// @route   DELETE /api/content/:id
// @access  Private (Admin only)
const deleteContent = async (req, res) => {
  try {
    const { id } = req.params;
    
    const content = await Content.findById(id);
    
    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found'
      });
    }
    
    await Content.findByIdAndDelete(id);
    
    res.status(200).json({
      success: true,
      message: 'Content deleted successfully'
    });
  } catch (error) {
    console.error('Delete content error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting content'
    });
  }
};

// @desc    Get all content (for admin)
// @route   GET /api/content
// @access  Private (Admin only)
const getAllContent = async (req, res) => {
  try {
    const content = await Content.find()
      .populate('author', 'avatar')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: content.length,
      data: content
    });
  } catch (error) {
    console.error('Get all content error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching content'
    });
  }
};

// @desc    Get single content item
// @route   GET /api/content/item/:id
// @access  Public
const getContentById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const content = await Content.findById(id).populate('author', 'avatar');
    
    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found'
      });
    }
    
    // Increment views
    await content.incrementViews();
    
    res.status(200).json({
      success: true,
      data: content
    });
  } catch (error) {
    console.error('Get content by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching content'
    });
  }
};

module.exports = {
  getContentByCategory,
  createContent,
  updateContent,
  deleteContent,
  getAllContent,
  getContentById
};
