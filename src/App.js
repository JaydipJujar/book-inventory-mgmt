import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import BookDetailsPage from './pages/BookDetailsPage';
import './App.css';

/**
 * Main App Component
 * Sets up routing for the application
 * - Landing page displays all books in a table
 * - Book details page shows individual book information
 */
function App() {
  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <h1>📚 Book Inventory Management System</h1>
          <p className="tagline">Manage your book collection efficiently</p>
        </header>
        
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/book/:id" element={<BookDetailsPage />} />
        </Routes>
        
        <footer className="app-footer">
          <p>&copy; 2026 Book Inventory System. Built with React.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;