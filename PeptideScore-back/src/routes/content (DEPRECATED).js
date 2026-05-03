const express = require('express');
const router = express.Router();
const {
  getContentByCategory,
  createContent,
  updateContent,
  deleteContent,
  getAllContent,
  getContentById
} = require('../controllers/contentController');
const { protect, admin } = require('../middleware/auth');
const {
  validateContent,
  validateContentUpdate,
  validateObjectId,
  validateCategory
} = require('../middleware/validation');

// @route   GET /api/content/:category
// @desc    Get content by category
// @access  Public
router.get('/:category', validateCategory, getContentByCategory);

// @route   GET /api/content/item/:id
// @desc    Get single content item
// @access  Public
router.get('/item/:id', validateObjectId('id'), getContentById);

// @route   GET /api/content
// @desc    Get all content (admin only)
// @access  Private (Admin)
router.get('/', protect, admin, getAllContent);

// @route   POST /api/content
// @desc    Create new content
// @access  Private (Admin)
router.post('/', protect, admin, validateContent, createContent);

// @route   PUT /api/content/:id
// @desc    Update content
// @access  Private (Admin)
router.put('/:id', protect, admin, validateObjectId('id'), validateContentUpdate, updateContent);

// @route   DELETE /api/content/:id
// @desc    Delete content
// @access  Private (Admin)
router.delete('/:id', protect, admin, validateObjectId('id'), deleteContent);

module.exports = router;
