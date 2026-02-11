import React, { useState, useEffect } from 'react';
import { validateBook } from '../utils/validation';
import './BookForm.css';

/**
 * BookForm Component
 * Reusable form for both creating and editing books
 * Includes comprehensive validation for all fields
 */
const BookForm = ({ book, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    publishedDate: '',
    publisher: '',
    overview: '',
    isbn: '',
    pages: '',
    rating: '',
    coverImage: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Pre-populate form if editing existing book
   */
  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title || '',
        author: book.author || '',
        publishedDate: book.publishedDate || '',
        publisher: book.publisher || '',
        overview: book.overview || '',
        isbn: book.isbn || '',
        pages: book.pages || '',
        rating: book.rating || '',
        coverImage: book.coverImage || ''
      });
    }
  }, [book]);

  /**
   * Handle input changes and clear errors for that field
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  /**
   * Handle form submission with validation
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate form data
    const validation = validateBook(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      setIsSubmitting(false);
      return;
    }

    // Submit the form
    onSubmit(formData);
    setIsSubmitting(false);
  };

  return (
    <div className="book-form-overlay">
      <div className="book-form-container">
        <h2>{book ? '✏️ Edit Book' : '➕ Add New Book'}</h2>
        
        <form onSubmit={handleSubmit} className="book-form">
          {/* Title Field */}
          <div className="form-group">
            <label htmlFor="title">
              Title <span className="required">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={errors.title ? 'error' : ''}
              placeholder="Enter book title"
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>

          {/* Author Field */}
          <div className="form-group">
            <label htmlFor="author">
              Author <span className="required">*</span>
            </label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              className={errors.author ? 'error' : ''}
              placeholder="Enter author name"
            />
            {errors.author && <span className="error-message">{errors.author}</span>}
          </div>

          {/* Published Date Field */}
          <div className="form-group">
            <label htmlFor="publishedDate">
              Published Year <span className="required">*</span>
            </label>
            <input
              type="text"
              id="publishedDate"
              name="publishedDate"
              value={formData.publishedDate}
              onChange={handleChange}
              className={errors.publishedDate ? 'error' : ''}
              placeholder="e.g., 2024"
              maxLength="4"
            />
            {errors.publishedDate && <span className="error-message">{errors.publishedDate}</span>}
          </div>

          {/* Publisher Field */}
          <div className="form-group">
            <label htmlFor="publisher">
              Publisher <span className="required">*</span>
            </label>
            <input
              type="text"
              id="publisher"
              name="publisher"
              value={formData.publisher}
              onChange={handleChange}
              className={errors.publisher ? 'error' : ''}
              placeholder="Enter publisher name"
            />
            {errors.publisher && <span className="error-message">{errors.publisher}</span>}
          </div>

          {/* Pages Field */}
          <div className="form-group">
            <label htmlFor="pages">Number of Pages</label>
            <input
              type="number"
              id="pages"
              name="pages"
              value={formData.pages}
              onChange={handleChange}
              className={errors.pages ? 'error' : ''}
              placeholder="e.g., 350"
              min="1"
            />
            {errors.pages && <span className="error-message">{errors.pages}</span>}
          </div>

          {/* ISBN Field */}
          <div className="form-group">
            <label htmlFor="isbn">ISBN</label>
            <input
              type="text"
              id="isbn"
              name="isbn"
              value={formData.isbn}
              onChange={handleChange}
              className={errors.isbn ? 'error' : ''}
              placeholder="e.g., 978-0-123456-78-9"
            />
            {errors.isbn && <span className="error-message">{errors.isbn}</span>}
          </div>

          {/* Rating Field */}
          <div className="form-group">
            <label htmlFor="rating">Rating (0-5)</label>
            <input
              type="number"
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              className={errors.rating ? 'error' : ''}
              placeholder="e.g., 4.5"
              step="0.1"
              min="0"
              max="5"
            />
            {errors.rating && <span className="error-message">{errors.rating}</span>}
          </div>

          {/* Overview Field */}
          <div className="form-group full-width">
            <label htmlFor="overview">Overview / Description</label>
            <textarea
              id="overview"
              name="overview"
              value={formData.overview}
              onChange={handleChange}
              placeholder="Enter book description or overview"
              rows="4"
            />
          </div>

          {/* Cover Image URL Field */}
          <div className="form-group full-width">
            <label htmlFor="coverImage">Cover Image URL (optional)</label>
            <input
              type="text"
              id="coverImage"
              name="coverImage"
              value={formData.coverImage}
              onChange={handleChange}
              placeholder="https://example.com/cover.jpg"
            />
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button 
              type="button" 
              className="btn-cancel"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving...' : (book ? 'Update Book' : 'Add Book')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookForm;