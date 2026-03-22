const mongoose = require('mongoose');

// Book schema with category support for library organization
const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Book title is required'],
    trim: true
  },
  author: {
    type: String,
    required: [true, 'Author name is required'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['novels', 'scientific', 'religious', 'grammar'],
    lowercase: true
  },
  imageUrl: {
    type: String,
    default: 'https://via.placeholder.com/200x280?text=No+Cover'
  },
  description: {
    type: String,
    default: 'No description available.'
  },
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for faster search by title
bookSchema.index({ title: 'text' });

module.exports = mongoose.model('Book', bookSchema);
