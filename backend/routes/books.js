const express = require('express');
const Book = require('../models/Book');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/books - Get all books, optionally filtered by category or search query
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};

    // Filter by category if provided
    if (category) {
      query.category = category.toLowerCase();
    }

    // Filter by title search if provided (case-insensitive partial match)
    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    const books = await Book.find(query).sort({ createdAt: -1 });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching books.' });
  }
});

// GET /api/books/user/favorites - Get all favorite books for logged-in user (protected)
// NOTE: This route MUST be defined before /:id to avoid Express matching "user" as an ID
router.get('/user/favorites', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).populate('favorites');
    res.json(user.favorites);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching favorites.' });
  }
});

// GET /api/books/:id - Get a single book by ID
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found.' });
    }
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching book.' });
  }
});

// POST /api/books - Add a new book (protected - requires login)
router.post('/', auth, async (req, res) => {
  try {
    const { title, author, category, imageUrl, description } = req.body;

    const book = new Book({
      title,
      author,
      category: category.toLowerCase(),
      imageUrl: imageUrl || undefined,
      description: description || undefined,
      addedBy: req.user.userId
    });

    await book.save();
    res.status(201).json({ message: 'Book added successfully!', book });
  } catch (error) {
    res.status(500).json({ message: 'Error adding book.' });
  }
});

// POST /api/books/:id/favorite - Toggle favorite status for a book (protected)
router.post('/:id/favorite', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    const bookId = req.params.id;

    // Check if book exists
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found.' });
    }

    // Toggle: add if not in favorites, remove if already there
    const index = user.favorites.indexOf(bookId);
    if (index === -1) {
      user.favorites.push(bookId);
      await user.save();
      res.json({ message: 'Book added to favorites!', isFavorite: true });
    } else {
      user.favorites.splice(index, 1);
      await user.save();
      res.json({ message: 'Book removed from favorites.', isFavorite: false });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error updating favorites.' });
  }
});

module.exports = router;
