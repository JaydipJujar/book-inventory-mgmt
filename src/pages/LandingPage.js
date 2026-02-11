import React, { useState, useEffect } from 'react';
import BookTable from '../components/BookTable';
import BookForm from '../components/BookForm';
import { fetchBooks, addBook, updateBook, deleteBook } from '../services/bookService';
import './LandingPage.css';

/**
 * LandingPage Component
 * Main page that displays all books and handles CRUD operations
 * Features:
 * - Fetches books from API on mount
 * - Displays books in a table format
 * - Provides Add, Edit, Delete functionality
 * - Includes search/filter capability
 */
const LandingPage = () => {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  /**
   * Fetch books when component mounts
   */
  useEffect(() => {
    loadBooks();
  }, []);

  /**
   * Filter books when search term changes
   */
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredBooks(books);
    } else {
      const filtered = books.filter(book => 
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.publisher.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredBooks(filtered);
    }
  }, [searchTerm, books]);

  /**
   * Load books from API
   */
  const loadBooks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchBooks();
      setBooks(data);
      setFilteredBooks(data);
    } catch (err) {
      setError('Failed to load books. Please try again later.');
      console.error('Error loading books:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle adding a new book
   */
  const handleAddBook = async (bookData) => {
    try {
      const newBook = addBook(bookData);
      setBooks(prev => [...prev, newBook]);
      setShowForm(false);
      // TODO: Show success message to user
    } catch (err) {
      alert('Failed to add book. Please try again.');
      console.error('Error adding book:', err);
    }
  };

  /**
   * Handle editing a book
   */
  const handleEditClick = (book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  /**
   * Handle updating a book
   */
  const handleUpdateBook = async (bookData) => {
    try {
      const updatedBook = updateBook(editingBook.id, bookData);
      setBooks(prev => prev.map(book => 
        book.id === editingBook.id ? updatedBook : book
      ));
      setShowForm(false);
      setEditingBook(null);
      // TODO: Show success message to user
    } catch (err) {
      alert('Failed to update book. Please try again.');
      console.error('Error updating book:', err);
    }
  };

  /**
   * Handle deleting a book
   */
  const handleDeleteBook = async (bookId) => {
    // Confirm deletion
    const confirmed = window.confirm('Are you sure you want to delete this book?');
    
    if (!confirmed) return;

    try {
      deleteBook(bookId);
      setBooks(prev => prev.filter(book => book.id !== bookId));
      // TODO: Show success message to user
    } catch (err) {
      alert('Failed to delete book. Please try again.');
      console.error('Error deleting book:', err);
    }
  };

  /**
   * Handle form cancellation
   */
  const handleFormCancel = () => {
    setShowForm(false);
    setEditingBook(null);
  };

  /**
   * Handle form submission (add or edit)
   */
  const handleFormSubmit = (bookData) => {
    if (editingBook) {
      handleUpdateBook(bookData);
    } else {
      handleAddBook(bookData);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="landing-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading books...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="landing-page">
        <div className="error-container">
          <p className="error-message">{error}</p>
          <button className="btn-retry" onClick={loadBooks}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="landing-page">
      <div className="page-header">
        <div className="header-content">
          <h2>Book Inventory</h2>
          <p className="inventory-count">
            Total Books: <strong>{books.length}</strong>
            {searchTerm && ` | Showing: ${filteredBooks.length}`}
          </p>
        </div>
        
        {/* Search and Add Controls */}
        <div className="controls">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 Search by title, author, or publisher..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button 
            className="btn-add-book"
            onClick={() => setShowForm(true)}
          >
            ➕ Add New Book
          </button>
        </div>
      </div>

      {/* Books Table */}
      <BookTable 
        books={filteredBooks}
        onEdit={handleEditClick}
        onDelete={handleDeleteBook}
      />

      {/* Add/Edit Form Modal */}
      {showForm && (
        <BookForm
          book={editingBook}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}
    </div>
  );
};

export default LandingPage;