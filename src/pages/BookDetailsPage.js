import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBookById } from '../services/bookService';
import './BookDetailsPage.css';

/**
 * BookDetailsPage Component
 * Displays detailed information about a specific book
 * Shows: cover image, title, author, publisher, published date, overview, etc.
 */
const BookDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetch book details when component mounts or ID changes
   */
  useEffect(() => {
    loadBookDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  /**
   * Load book details from service
   */
  const loadBookDetails = () => {
    try {
      setLoading(true);
      setError(null);
      const bookData = getBookById(id);
      setBook(bookData);
    } catch (err) {
      setError('Book not found');
      console.error('Error loading book details:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Navigate back to landing page
   */
  const handleGoBack = () => {
    navigate('/');
  };

  // Loading state
  if (loading) {
    return (
      <div className="book-details-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading book details...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !book) {
    return (
      <div className="book-details-page">
        <div className="error-container">
          <h2>📚 {error || 'Book not found'}</h2>
          <p>The book you're looking for doesn't exist or has been removed.</p>
          <button className="btn-back" onClick={handleGoBack}>
            ← Back to Inventory
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="book-details-page">
      <div className="details-container">
        {/* Back Button */}
        <button className="btn-back-top" onClick={handleGoBack}>
          ← Back to Inventory
        </button>

        {/* Book Details Card */}
        <div className="book-details-card">
          {/* Left Section - Cover Image */}
          <div className="book-cover-section">
            <img 
              src={book.coverImage} 
              alt={`${book.title} cover`}
              className="book-cover-large"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x400?text=No+Cover+Available';
              }}
            />
            <div className="rating-badge">
              <span className="star">⭐</span>
              <span className="rating-value">{book.rating}</span>
              <span className="rating-label">/ 5.0</span>
            </div>
          </div>

          {/* Right Section - Book Information */}
          <div className="book-info-section">
            <h1 className="book-title-large">{book.title}</h1>
            <p className="book-author-large">by {book.author}</p>

            {/* Book Metadata */}
            <div className="book-metadata">
              <div className="metadata-item">
                <span className="metadata-label">📅 Published:</span>
                <span className="metadata-value">{book.publishedDate}</span>
              </div>

              <div className="metadata-item">
                <span className="metadata-label">🏢 Publisher:</span>
                <span className="metadata-value">{book.publisher}</span>
              </div>

              {book.isbn && book.isbn !== 'N/A' && (
                <div className="metadata-item">
                  <span className="metadata-label">📖 ISBN:</span>
                  <span className="metadata-value">{book.isbn}</span>
                </div>
              )}

              {book.pages && (
                <div className="metadata-item">
                  <span className="metadata-label">📄 Pages:</span>
                  <span className="metadata-value">{book.pages}</span>
                </div>
              )}
            </div>

            {/* Book Overview */}
            <div className="book-overview">
              <h3>📝 Overview</h3>
              <p>{book.overview}</p>
            </div>

            {/* Additional Information */}
            <div className="additional-info">
              <div className="info-badge">
                <span className="badge-icon">🆔</span>
                <span className="badge-text">Book ID: {book.id}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailsPage;