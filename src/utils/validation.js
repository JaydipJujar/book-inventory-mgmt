/**
 * Validation Utilities
 * Contains all form validation logic for book data
 */

/**
 * Validate email format
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate if a value is a valid integer
 */
export const isValidInteger = (value) => {
  return /^\d+$/.test(value) && !isNaN(parseInt(value));
};

/**
 * Validate if a value is a valid year
 */
export const isValidYear = (year) => {
  const yearNum = parseInt(year);
  const currentYear = new Date().getFullYear();
  return isValidInteger(year) && yearNum >= 1000 && yearNum <= currentYear + 10;
};

/**
 * Validate if a string is not empty
 */
export const isNotEmpty = (value) => {
  return value && value.trim().length > 0;
};

/**
 * Validate if a value is within a specific range
 */
export const isInRange = (value, min, max) => {
  const num = parseFloat(value);
  return !isNaN(num) && num >= min && num <= max;
};

/**
 * Validate ISBN format (basic check)
 */
export const isValidISBN = (isbn) => {
  // Remove hyphens and spaces
  const cleanISBN = isbn.replace(/[-\s]/g, '');
  // Check if it's 10 or 13 digits
  return /^\d{10}$/.test(cleanISBN) || /^\d{13}$/.test(cleanISBN);
};

/**
 * Comprehensive book validation
 * Returns an object with validation errors
 */
export const validateBook = (bookData) => {
  const errors = {};
  
  // Title validation
  if (!isNotEmpty(bookData.title)) {
    errors.title = 'Title is required';
  } else if (bookData.title.length > 200) {
    errors.title = 'Title must be less than 200 characters';
  }
  
  // Author validation
  if (!isNotEmpty(bookData.author)) {
    errors.author = 'Author name is required';
  } else if (bookData.author.length > 100) {
    errors.author = 'Author name must be less than 100 characters';
  }
  
  // Published date validation
  if (!isNotEmpty(bookData.publishedDate)) {
    errors.publishedDate = 'Published date is required';
  } else if (!isValidYear(bookData.publishedDate)) {
    errors.publishedDate = 'Please enter a valid year';
  }
  
  // Publisher validation
  if (!isNotEmpty(bookData.publisher)) {
    errors.publisher = 'Publisher is required';
  }
  
  // Pages validation (optional but should be integer if provided)
  if (bookData.pages && !isValidInteger(bookData.pages)) {
    errors.pages = 'Pages must be a valid number';
  } else if (bookData.pages && parseInt(bookData.pages) <= 0) {
    errors.pages = 'Pages must be greater than 0';
  }
  
  // Rating validation (optional but should be in range if provided)
  if (bookData.rating && !isInRange(bookData.rating, 0, 5)) {
    errors.rating = 'Rating must be between 0 and 5';
  }
  
  // ISBN validation (optional but should be valid format if provided)
  if (bookData.isbn && bookData.isbn !== 'N/A' && !isValidISBN(bookData.isbn)) {
    errors.isbn = 'Please enter a valid ISBN (10 or 13 digits)';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};