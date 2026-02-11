import React from 'react';
import { useNavigate } from 'react-router-dom';
import './BookTable.css';

/**
 * BookTable Component
 * Displays books in a responsive table format
 * Handles click events to navigate to book details
 */
const BookTable = ({ books, onEdit, onDelete }) => {
  const navigate = useNavigate();

  /**
   * Handle row click to view book details
   */
  const handleRowClick = (bookId) => {
    navigate(`/book/${bookId}`);
  };

  /**
   * Prevent row click when action buttons are clicked
   */
  const handleActionClick = (e) => {
    e.stopPropagation();
  };

  if (books.length === 0) {
    return (
      <div className="empty-state">
        <p>📚 No books in inventory. Add your first book!</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="book-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Published Year</th>
            <th>Publisher</th>
            <th>Rating</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr 
              key={book.id} 
              onClick={() => handleRowClick(book.id)}
              className="table-row-clickable"
            >
              <td>{book.id}</td>
              <td className="book-title">{book.title}</td>
              <td>{book.author}</td>
              <td>{book.publishedDate}</td>
              <td>{book.publisher}</td>
              <td>
                <span className="rating">⭐ {book.rating}</span>
              </td>
              <td className="actions-cell" onClick={handleActionClick}>
                <button 
                  className="btn-edit"
                  onClick={() => onEdit(book)}
                  title="Edit book"
                >
                  ✏️ Edit
                </button>
                <button 
                  className="btn-delete"
                  onClick={() => onDelete(book.id)}
                  title="Delete book"
                >
                  🗑️ Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookTable;