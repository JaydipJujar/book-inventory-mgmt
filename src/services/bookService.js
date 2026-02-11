import axios from 'axios';

/**
 * API Service for Book Management
 * Handles all API calls for CRUD operations
 * Using Open Library API as a demo data source
 */

const API_BASE_URL = 'https://openlibrary.org';

// In-memory storage for demo purposes (simulates backend database)
let localBooks = [];

/**
 * Fetch books from API
 * Using Open Library API to get real book data
 */
export const fetchBooks = async () => {
  try {
    // Fetch popular books from Open Library
    const response = await axios.get(`${API_BASE_URL}/subjects/fiction.json?limit=20`);
    
    // Transform API response to our book format
    const books = response.data.works.map((work, index) => ({
      id: index + 1,
      title: work.title,
      author: work.authors?.[0]?.name || 'Unknown Author',
      publishedDate: work.first_publish_year || 'Unknown',
      publisher: 'Various Publishers', // API doesn't provide this directly
      overview: work.subject?.slice(0, 3).join(', ') || 'No description available',
      coverImage: work.cover_id 
        ? `https://covers.openlibrary.org/b/id/${work.cover_id}-M.jpg`
        : 'https://via.placeholder.com/150x200?text=No+Cover',
      isbn: work.isbn?.[0] || 'N/A',
      pages: Math.floor(Math.random() * 400) + 100, // Random for demo
      rating: (Math.random() * 2 + 3).toFixed(1) // Random rating 3.0-5.0
    }));
    
    // Store in local memory for CRUD operations
    localBooks = books;
    return books;
  } catch (error) {
    console.error('Error fetching books:', error);
    
    // Fallback to mock data if API fails
    return getMockBooks();
  }
};

/**
 * Get a single book by ID
 */
export const getBookById = (id) => {
  const book = localBooks.find(book => book.id === parseInt(id));
  if (!book) {
    throw new Error('Book not found');
  }
  return book;
};

/**
 * Add a new book to the inventory
 */
export const addBook = (bookData) => {
  const newBook = {
    id: localBooks.length > 0 ? Math.max(...localBooks.map(b => b.id)) + 1 : 1,
    ...bookData,
    coverImage: bookData.coverImage || 'https://via.placeholder.com/150x200?text=No+Cover',
    rating: bookData.rating || '0.0'
  };
  
  localBooks.push(newBook);
  return newBook;
};

/**
 * Update an existing book
 */
export const updateBook = (id, bookData) => {
  const index = localBooks.findIndex(book => book.id === parseInt(id));
  
  if (index === -1) {
    throw new Error('Book not found');
  }
  
  localBooks[index] = {
    ...localBooks[index],
    ...bookData,
    id: parseInt(id) // Ensure ID doesn't change
  };
  
  return localBooks[index];
};

/**
 * Delete a book from inventory
 */
export const deleteBook = (id) => {
  const index = localBooks.findIndex(book => book.id === parseInt(id));
  
  if (index === -1) {
    throw new Error('Book not found');
  }
  
  localBooks.splice(index, 1);
  return true;
};

/**
 * Mock data fallback
 * Used when API is unavailable
 */
const getMockBooks = () => {
  const mockBooks = [
    {
      id: 1,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      publishedDate: '1925',
      publisher: 'Charles Scribner\'s Sons',
      overview: 'A classic American novel set in the Jazz Age',
      coverImage: 'https://via.placeholder.com/150x200?text=The+Great+Gatsby',
      isbn: '978-0-7432-7356-5',
      pages: 180,
      rating: '4.5'
    },
    {
      id: 2,
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      publishedDate: '1960',
      publisher: 'J. B. Lippincott & Co.',
      overview: 'A gripping tale of racial injustice and childhood innocence',
      coverImage: 'https://via.placeholder.com/150x200?text=To+Kill+a+Mockingbird',
      isbn: '978-0-06-112008-4',
      pages: 324,
      rating: '4.8'
    },
    {
      id: 3,
      title: '1984',
      author: 'George Orwell',
      publishedDate: '1949',
      publisher: 'Secker & Warburg',
      overview: 'A dystopian social science fiction novel',
      coverImage: 'https://via.placeholder.com/150x200?text=1984',
      isbn: '978-0-452-28423-4',
      pages: 328,
      rating: '4.7'
    }
  ];
  
  localBooks = mockBooks;
  return mockBooks;
};