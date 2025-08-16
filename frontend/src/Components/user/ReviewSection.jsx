import React, { useState, useEffect } from 'react';
import { Star, StarHalf, Edit, Trash2, Bot, Loader } from 'lucide-react';
import axios from 'axios';

const ReviewSection = () => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [userReviews, setUserReviews] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(true);

  // Bad words detection
  const hasBadWords = (text) => {
    if (!text) return false;
    
    const badWords = [
      'shit', 'fuck', 'ass', 'bitch', 'damn', 'hell',
      'putang', 'gago', 'bobo', 'tanga', 'ulol',
      'pakyu', 'leche', 'punyeta', 'tarantado'
    ];
    
    return badWords.some(word => 
      new RegExp(`\\b${word}\\b`, 'i').test(text)
    );
  };

  // AI Response Generator
  const generateAIResponse = (review) => {
    if (review.aiResponse) return review.aiResponse;
    
    const hasProfanity = hasBadWords(review.comment);
    const isPositive = review.rating >= 4;
    
    if (hasProfanity) {
      return {
        name: "HazWaste AI",
        comment: "We're sorry for any inconvenience caused. Our team will review this feedback.",
        isAI: true,
        timestamp: new Date(review.createdAt)
      };
    }
    
    if (isPositive) {
      const responses = [
        "Thank you for your wonderful feedback! We're thrilled to hear about your positive experience.",
        "We appreciate your kind words! Our team works hard to provide excellent service.",
        "Thanks for the 5-star review! We're honored to serve customers like you."
      ];
      return {
        name: "HazWaste AI",
        comment: responses[Math.floor(Math.random() * responses.length)],
        isAI: true,
        timestamp: new Date(review.createdAt)
      };
    }
    
    const responses = [
      "Thank you for your honest feedback. We're constantly working to improve our services.",
      "We appreciate you taking the time to share your experience. We'll use this feedback to do better.",
      "We're sorry to hear about your experience. Our quality team will review this feedback."
    ];
    return {
      name: "HazWaste AI",
      comment: responses[Math.floor(Math.random() * responses.length)],
      isAI: true,
      timestamp: new Date(review.createdAt)
    };
  };

  // Filter bad words in display
  const filterText = (text) => {
    if (!text) return text;
    return hasBadWords(text) 
      ? text.replace(/\w+/g, (word) => 
          hasBadWords(word) ? '*'.repeat(word.length) : word
        )
      : text;
  };

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const token = localStorage.getItem('token');
        
        const [reviewsRes, averageRes, userRes, userDataRes] = await Promise.all([
          axios.get('http://localhost:4000/api/reviews'),
          axios.get('http://localhost:4000/api/reviews/average'),
          token ? 
            axios.get('http://localhost:4000/api/reviews/my-reviews', {
              headers: { Authorization: `Bearer ${token}` }
            }).catch(err => null) 
            : Promise.resolve(null),
          token ?
            axios.get('http://localhost:4000/api/users/me', {
              headers: { Authorization: `Bearer ${token}` }
            }).catch(err => null)
            : Promise.resolve(null)
        ]);

        if (userDataRes?.data?.role === 'admin') {
          setIsAdmin(true);
        }

        // Sort reviews by date (newest first)
        const sortedReviews = reviewsRes.data.sort((a, b) => 
          new Date(b.createdAt) - new Date(a.createdAt)
        );

        const reviewsWithAI = sortedReviews.map(review => ({
          ...review,
          aiResponse: generateAIResponse(review)
        }));

        setReviews(reviewsWithAI);
        setAverageRating(averageRes.data.averageRating || 0);
        setTotalReviews(averageRes.data.totalReviews || 0);
        
        if (userRes?.data) {
          setUserReviews(userRes.data);
          setShowReviewForm(userRes.data.length === 0);
        }
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim() || rating === 0) return;
    
    setIsSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const reviewData = { rating, comment };

      let response;
      if (editingReviewId) {
        response = await axios.put(
          `http://localhost:4000/api/reviews/${editingReviewId}`,
          reviewData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        response = await axios.post(
          'http://localhost:4000/api/reviews',
          reviewData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      setIsLoading(true);
      
      const [reviewsRes, averageRes, userRes] = await Promise.all([
        axios.get('http://localhost:4000/api/reviews'),
        axios.get('http://localhost:4000/api/reviews/average'),
        axios.get('http://localhost:4000/api/reviews/my-reviews', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      // Sort reviews by date (newest first)
      const sortedReviews = reviewsRes.data.sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
      );

      const reviewsWithAI = sortedReviews.map(review => ({
        ...review,
        aiResponse: generateAIResponse(review)
      }));

      setReviews(reviewsWithAI);
      setAverageRating(averageRes.data.averageRating || 0);
      setTotalReviews(averageRes.data.totalReviews || 0);
      setUserReviews(userRes.data);
      setShowReviewForm(false);

      // Reset form
      setIsEditing(false);
      setEditingReviewId(null);
      setComment('');
      setRating(0);
    } catch (err) {
      console.error('Error submitting review:', err);
    } finally {
      setIsSubmitting(false);
      setIsLoading(false);
    }
  };

  const handleEdit = (review) => {
    setEditingReviewId(review._id);
    setRating(review.rating);
    setComment(review.comment);
    setIsEditing(true);
    setShowReviewForm(true);
  };

  const handleDelete = async (reviewId) => {
    if (!reviewId) return;
    
    try {
      const token = localStorage.getItem('token');
      await axios.delete(
        `http://localhost:4000/api/reviews/${reviewId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setIsLoading(true);
      
      const [reviewsRes, averageRes, userRes] = await Promise.all([
        axios.get('http://localhost:4000/api/reviews'),
        axios.get('http://localhost:4000/api/reviews/average'),
        axios.get('http://localhost:4000/api/reviews/my-reviews', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      // Sort reviews by date (newest first)
      const sortedReviews = reviewsRes.data.sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
      );

      const reviewsWithAI = sortedReviews.map(review => ({
        ...review,
        aiResponse: generateAIResponse(review)
      }));

      setReviews(reviewsWithAI);
      setAverageRating(averageRes.data.averageRating || 0);
      setTotalReviews(averageRes.data.totalReviews || 0);
      setUserReviews(userRes.data);
      setShowReviewForm(userRes.data.length === 0);
      
      if (editingReviewId === reviewId) {
        setIsEditing(false);
        setEditingReviewId(null);
        setComment('');
        setRating(0);
      }
    } catch (err) {
      console.error('Error deleting review:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAIResponse = async (reviewId) => {
    if (!reviewId || !isAdmin) return;
    
    try {
      const token = localStorage.getItem('token');
      await axios.delete(
        `http://localhost:4000/api/reviews/${reviewId}/ai-response`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setIsLoading(true);
      
      const reviewsRes = await axios.get('http://localhost:4000/api/reviews');

      // Sort reviews by date (newest first)
      const sortedReviews = reviewsRes.data.sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
      );

      const reviewsWithAI = sortedReviews.map(review => ({
        ...review,
        aiResponse: review._id === reviewId ? null : generateAIResponse(review)
      }));

      setReviews(reviewsWithAI);
    } catch (err) {
      console.error('Error deleting AI response:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const renderStars = (rating, size = 20) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={size} fill="#FFD700" stroke="#FFD700" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<StarHalf key={i} size={size} fill="#FFD700" stroke="#FFD700" />);
      } else {
        stars.push(<Star key={i} size={size} stroke="#FFD700" />);
      }
    }

    return stars;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
        <Loader className="spinner" size={48} />
        <p>Loading reviews...</p>
        <style jsx>{`
          .loading-screen {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 300px;
            gap: 1rem;
          }
          .spinner {
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="review-section">
      <h2>Reviews & Ratings</h2>
      
      <div className="rating-summary">
        <div className="average-rating">
          <span className="rating-number">{averageRating.toFixed(1)}</span>
          <div className="stars">
            {renderStars(averageRating)}
          </div>
          <span className="total-reviews">({totalReviews} reviews)</span>
        </div>
      </div>

      {userReviews.length > 0 && (
        <div className="user-reviews">
          <h3>Your Reviews</h3>
          {userReviews.map(review => (
            <div key={review._id} className="user-review-item">
              <div className="review-header">
                <div className="stars">{renderStars(review.rating)}</div>
                <div className="review-actions">
                  <button 
                    onClick={() => handleEdit(review)} 
                    className="edit-btns"
                    disabled={isSubmitting}
                  >
                    <Edit size={16} /> Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(review._id)} 
                    className="delete-btn"
                    disabled={isSubmitting}
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
              <p className="review-comment">{filterText(review.comment)}</p>
              <span className="review-date">{formatDate(review.createdAt)}</span>
            </div>
          ))}
        </div>
      )}

      {(showReviewForm || isEditing) && (
        <div className="add-review">
          <h3>{isEditing ? 'Edit Your Review' : 'Add Your Review'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="star-rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  className="star-button"
                  aria-label={`Rate ${star} star`}
                >
                  <Star
                    size={24}
                    fill={star <= rating ? "#FFD700" : "none"}
                    stroke="#FFD700"
                  />
                </button>
              ))}
            </div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience..."
              required
              aria-label="Review comment"
            />
            <div className="form-actions">
              <button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting || !comment.trim() || rating === 0}
              >
                {isSubmitting ? (
                  <>
                    <Loader size={16} className="submit-spinner" />
                    {isEditing ? 'Updating...' : 'Submitting...'}
                  </>
                ) : isEditing ? 'Update Review' : 'Submit Review'}
              </button>
              {isEditing && (
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setEditingReviewId(null);
                    setComment('');
                    setRating(0);
                    setShowReviewForm(false);
                  }}
                  className="cancel-btn"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      {!showReviewForm && !isEditing && userReviews.length === 0 && (
        <button 
          onClick={() => setShowReviewForm(true)}
          className="add-review-btn"
        >
          Add Your Review
        </button>
      )}

      <div className="all-reviews">
        <h3>Recent Reviews</h3>
        {reviews.length > 0 ? (
          reviews.map((review) => (
            <div key={review._id} className="review-item">
              <div className="review-header">
                <div>
                  <span className="reviewer-name">
                    {review.user?.username || 'Anonymous'}
                  </span>
                  <div className="stars">
                    {renderStars(review.rating, 16)}
                  </div>
                </div>
                <span className="review-date">
                  {formatDate(review.createdAt)}
                </span>
              </div>
              <p className="review-comment">{filterText(review.comment)}</p>
              
              {review.aiResponse && (
                <div className="ai-response">
                  <div className="ai-header">
                    <Bot size={16} className="ai-icon" />
                    <span className="ai-name">{review.aiResponse.name}</span>
                    <span className="ai-date">
                      {formatDate(review.aiResponse.timestamp)}
                    </span>
                    {isAdmin && (
                      <button 
                        onClick={() => handleDeleteAIResponse(review._id)}
                        className="delete-ai-btn"
                        title="Delete AI Response"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                  <p className="ai-comment">{review.aiResponse.comment}</p>
                </div>
              )}
            </div>
          ))
        ) : (
          <p className="no-reviews">No reviews yet. Be the first to review!</p>
        )}
      </div>

      <style jsx>{`
        .review-section {
          max-width: 800px;
          margin: 0 auto;
          padding: 2rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #333;
        }
        
        h2, h3 {
          color: #2c3e50;
          margin-bottom: 1rem;
        }
        
        .rating-summary {
          background: #f8f9fa;
          padding: 1.5rem;
          border-radius: 8px;
          margin-bottom: 2rem;
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }
        
        .average-rating {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
        }
        
        .rating-number {
          font-size: 2.5rem;
          font-weight: bold;
          color: #2c3e50;
        }
        
        .stars {
          display: flex;
          gap: 0.2rem;
        }
        
        .total-reviews {
          color: #7f8c8d;
          font-size: 0.9rem;
        }
        
        .user-reviews, .add-review {
          background: #fff;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          padding: 1.5rem;
          margin-bottom: 2rem;
          box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        }
        
        .user-review-item {
          padding: 1rem 0;
          border-bottom: 1px solid #eee;
        }
        
        .user-review-item:last-child {
          border-bottom: none;
        }
        
        .review-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        
        .review-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }
        
        .review-actions {
          display: flex;
          gap: 1rem;
        }
        
        button {
          padding: 0.5rem 1rem;
          border-radius: 4px;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.2s;
          border: none;
          font-size: 0.9rem;
        }
        
        .star-button {
          background: none;
          padding: 0.2rem;
          cursor: pointer;
        }
        
        .edit-btns {
          background: #ffc107;
          color: #000;
        }
        
        .delete-btn {
          background: #dc3545;
          color: #fff;
        }
        
        .submit-btn, .save-btn {
          background: #28a745;
          color: #fff;
        }
        
        .cancel-btn {
          background: #6c757d;
          color: #fff;
        }
        
        .add-review-btn {
          background: #007bff;
          color: #fff;
          margin-bottom: 2rem;
          width: 100%;
        }
        
        textarea {
          width: 100%;
          padding: 0.8rem;
          border: 1px solid #ddd;
          border-radius: 4px;
          min-height: 100px;
          margin: 1rem 0;
          font-family: inherit;
          resize: vertical;
        }
        
        .form-actions {
          display: flex;
          gap: 1rem;
          justify-content: flex-end;
        }
        
        .submit-spinner {
          animation: spin 1s linear infinite;
        }
        
        .all-reviews {
          margin-top: 2rem;
        }
        
        .review-item {
          padding: 1.5rem 0;
          border-bottom: 1px solid #eee;
        }
        
        .reviewer-name {
          font-weight: 600;
          color: #2c3e50;
        }
        
        .review-date {
          font-size: 0.8rem;
          color: #7f8c8d;
        }
        
        .review-comment {
          white-space: pre-line;
          line-height: 1.5;
          margin: 0.5rem 0;
        }
        
        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        
        .ai-response {
          background-color: #f8f9fa;
          border-left: 3px solid #00bfa6;
          padding: 0.8rem;
          margin-top: 1rem;
          border-radius: 0 4px 4px 0;
          position: relative;
        }
        
        .ai-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.3rem;
          flex-wrap: wrap;
        }
        
        .ai-name {
          font-weight: 600;
          color: #00bfa6;
        }
        
        .ai-date {
          font-size: 0.7rem;
          color: #7f8c8d;
          margin-left: auto;
        }
        
        .ai-comment {
          color: #555;
          font-size: 0.9rem;
          margin-left: 1.5rem;
          line-height: 1.4;
        }
        
        .ai-icon {
          color: #00bfa6;
        }
        
        .delete-ai-btn {
          background: none;
          border: none;
          padding: 0.2rem;
          color: #dc3545;
          cursor: pointer;
          margin-left: 0.5rem;
        }
        
        .no-reviews {
          color: #7f8c8d;
          text-align: center;
          padding: 2rem 0;
        }
        
        @media (max-width: 600px) {
          .review-section {
            padding: 1rem;
          }
          
          .average-rating {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }
          
          .review-footer {
            flex-direction: column;
            align-items: flex-start;
          }
          
          .review-actions {
            width: 100%;
            justify-content: flex-end;
          }
        }
      `}</style>
    </div>
  );
};

export default ReviewSection;