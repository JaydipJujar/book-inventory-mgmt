# 📚 Book Inventory Management System

A full-featured React web application for managing a book inventory with CRUD operations, API integration, and a responsive design.

## 🌟 Features

- **Landing Page**: Displays all books in a clean, scrollable table format
- **CRUD Operations**: Create, Read, Update, and Delete books
- **API Integration**: Fetches real book data from Open Library API
- **Book Details Page**: Click any book to view detailed information
- **Search Functionality**: Filter books by title, author, or publisher
- **Form Validation**: Comprehensive validation for all input fields
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Interactive UI**: Smooth animations and user-friendly interface

## 🛠️ Technologies Used

- **React** 18.2.0 - Frontend framework
- **React Router** 6.20.0 - Client-side routing
- **Axios** 1.6.2 - HTTP client for API calls
- **CSS3** - Styling with modern features
- **Open Library API** - Book data source

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **VS Code** (recommended) - [Download here](https://code.visualstudio.com/)

## 🚀 Installation & Setup

### Step 1: Open Project in VS Code

1. Open VS Code
2. Click `File` → `Open Folder`
3. Navigate to and select the `book-inventory-system` folder
4. The folder should open in VS Code

### Step 2: Install Dependencies

Open the integrated terminal in VS Code:
- Press `` Ctrl + ` `` (backtick) or
- Go to `Terminal` → `New Terminal`

Then run:

```bash
npm install
```

This will install all required dependencies listed in `package.json`.

### Step 3: Run the Application

Once installation is complete, start the development server:

```bash
npm start
```

The application will automatically open in your default browser at:
```
http://localhost:3000
```

If it doesn't open automatically, manually navigate to the URL above.

## 📱 How to Use the Application

### Viewing Books
- The landing page displays all books in a table
- Scroll through the list to see all available books
- Click on any row to view detailed information about that book

### Adding a New Book
1. Click the "➕ Add New Book" button
2. Fill in all required fields (marked with *)
3. Optionally add pages, ISBN, rating, and cover image URL
4. Click "Add Book" to save

### Editing a Book
1. Click the "✏️ Edit" button on any book row
2. Modify the information in the form
3. Click "Update Book" to save changes

### Deleting a Book
1. Click the "🗑️ Delete" button on any book row
2. Confirm the deletion in the popup dialog

### Searching for Books
- Use the search bar to filter books by title, author, or publisher
- Results update in real-time as you type

## 📁 Project Structure

```
book-inventory-system/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/             # Reusable components
│   │   ├── BookTable.js        # Table component for displaying books
│   │   ├── BookTable.css
│   │   ├── BookForm.js         # Form for add/edit operations
│   │   └── BookForm.css
│   ├── pages/                  # Page components
│   │   ├── LandingPage.js      # Main inventory page
│   │   ├── LandingPage.css
│   │   ├── BookDetailsPage.js  # Individual book details
│   │   └── BookDetailsPage.css
│   ├── services/               # API and business logic
│   │   └── bookService.js      # Book CRUD operations
│   ├── utils/                  # Utility functions
│   │   └── validation.js       # Form validation logic
│   ├── App.js                  # Main app component with routing
│   ├── App.css                 # App-level styles
│   ├── index.js                # Entry point
│   └── index.css               # Global styles
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

## 🔧 Available Scripts

In the project directory, you can run:

### `npm start`
Runs the app in development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### `npm run build`
Builds the app for production to the `build` folder.
The build is optimized and ready for deployment.

### `npm test`
Launches the test runner in interactive watch mode.

## ✅ Form Validation Rules

The application includes comprehensive validation:

- **Title**: Required, max 200 characters
- **Author**: Required, max 100 characters
- **Published Year**: Required, must be a valid year (1000-2036)
- **Publisher**: Required
- **Pages**: Must be a positive integer (if provided)
- **ISBN**: Must be 10 or 13 digits (if provided)
- **Rating**: Must be between 0 and 5 (if provided)

## 🎨 Design Features

- **Gradient Backgrounds**: Beautiful purple gradient for a modern look
- **Responsive Tables**: Automatically adapts to different screen sizes
- **Card-based Layouts**: Clean, organized information display
- **Smooth Animations**: Enhances user experience with subtle transitions
- **Custom Scrollbars**: Styled scrollbars for better aesthetics
- **Mobile-First**: Fully functional on all device sizes

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is already in use:
1. The terminal will ask if you want to use a different port
2. Type `Y` and press Enter
3. The app will run on the next available port (usually 3001)

### Module Not Found Errors
If you see module errors:
```bash
rm -rf node_modules package-lock.json
npm install
```

### API Loading Issues
If books don't load from the API:
- The app has fallback mock data that will display automatically
- Check your internet connection
- The console will show any API errors

## 📝 Notes for Development

- The app uses an in-memory storage system for CRUD operations
- Data is fetched fresh on each page reload
- For production, you'd want to connect to a real backend API
- All validation logic is centralized in `utils/validation.js`
- Component styles are modular and scoped to each component

## 🔮 Future Enhancements

Potential features to add:
- User authentication and authorization
- Persistent database backend
- Advanced search and filtering options
- Bulk import/export functionality
- Book cover upload capability
- Reading lists and favorites
- Book lending/borrowing tracking

## 👨‍💻 Developer Information

This project was built as a demonstration of:
- React component architecture
- State management with hooks
- Client-side routing
- Form handling and validation
- API integration
- Responsive design principles
- Modern CSS techniques

## 📄 License

This project is open source and available for educational purposes.

---

**Happy Reading! 📖**