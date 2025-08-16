const express = require('express');
const Review = require('../models/Review');
const User = require('../models/User');
const { authenticateUser } = require('../middleware/auth');


const router = express.Router();

// Custom profanity filter
const profanityFilter = (text) => {
  if (!text) return text;
  
  const badWords = [
    'shit', 'fuck', 'asshole', 'bitch', 'damn',
    'putang', 'gago', 'bobo', 'tanga', 'ulol',
    'pakyu', 'leche', 'punyeta', 'tarantado'
  ];

  return text.split(/\b/).map(word => {
    const lowerWord = word.toLowerCase();
    if (badWords.includes(lowerWord)) {
      return word.replace(/[a-zA-Z]/g, '*');
    }
    return word;
  }).join('');
};

// Create a new review
router.post('/', authenticateUser, async (req, res) => {
  try {
    let { rating, comment } = req.body;
    
    // Validate input
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Please provide a valid rating between 1 and 5' });
    }

    // Filter profanity
    comment = profanityFilter(comment || '');

    const review = new Review({
      user: req.user.id,
      rating,
      comment
    });

    await review.save();
    res.status(201).json(review);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get all reviews
router.get('/', async (req, res) => {
  try {
    const reviews = await Review.find().populate('user', 'username email');
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get average rating
router.get('/average', async (req, res) => {
  try {
    const result = await Review.aggregate([
      {
        $group: {
          _id: null,
          averageRating: { $avg: "$rating" },
          totalReviews: { $sum: 1 }
        }
      }
    ]);
    
    res.json({
      averageRating: result[0]?.averageRating || 0,
      totalReviews: result[0]?.totalReviews || 0
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user's review
router.get('/my-review', authenticateUser, async (req, res) => {
  try {
    const review = await Review.findOne({ user: req.user.id });
    if (!review) {
      return res.status(404).json({ message: 'No review found for this user' });
    }
    res.json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update review
router.put('/:id', authenticateUser, async (req, res) => {
  try {
    const review = await Review.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    
    if (!review) {
      return res.status(404).json({ message: 'Review not found or unauthorized' });
    }
    
    res.json(review);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete review
router.delete('/:id', authenticateUser, async (req, res) => {
  try {
    const review = await Review.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });
    
    if (!review) {
      return res.status(404).json({ message: 'Review not found or unauthorized' });
    }
    
    res.json({ message: 'Review deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;