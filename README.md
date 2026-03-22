# LibraryHub - Modern Library Management System

A full-stack library management website built with **HTML, CSS, JavaScript** (frontend) and **Node.js + Express + MongoDB** (backend). Features a modern dark-themed UI with authentication, book categories, search, favorites, and more.

## Features

- **Authentication** – Register and login with secure password hashing (bcrypt) and JWT tokens
- **Dashboard** – Browse books organized by category (Novels, Scientific, Religious, Grammar)
- **Book Carousels** – Horizontal sliders with left/right navigation for each category
- **Read Modal** – View book details in an overlay popup with cover, author, and description
- **Favorites** – Save books to your personal favorites list, with a dedicated Favorites page
- **Add Books** – Add new books via a modal form with title, author, category, image URL, and description
- **Search** – Real-time search that filters books by title across all categories
- **Responsive Design** – Works on desktop, tablet, and mobile with smooth animations
- **Sidebar Navigation** – Quick access to Home, categories, Favorites, and Logout

## Project Structure

```
my-project/
├── backend/
│   ├── server.js              # Express server entry point
│   ├── package.json           # Backend dependencies
│   ├── .env                   # Environment variables (MongoDB URI, JWT secret)
│   ├── seed.js                # Database seeder with sample books
│   ├── models/
│   │   ├── User.js            # User model (auth, favorites)
│   │   └── Book.js            # Book model (title, author, category, etc.)
│   ├── routes/
│   │   ├── auth.js            # Authentication routes (register, login)
│   │   └── books.js           # Book CRUD and favorites routes
│   └── middleware/
│       └── auth.js            # JWT authentication middleware
├── frontend/
│   ├── index.html             # Login / Register page
│   ├── dashboard.html         # Main dashboard with book categories
│   ├── favorites.html         # User's saved favorites page
│   ├── css/
│   │   └── style.css          # Complete stylesheet (dark theme, responsive)
│   └── js/
│       ├── config.js          # API URL configuration
│       ├── auth.js            # Login/Register logic
│       ├── dashboard.js       # Dashboard, categories, search, modals
│       └── favorites.js       # Favorites page logic
└── README.md
```

## Prerequisites

- **Node.js** (v16 or higher)
- **MongoDB** (local or cloud via [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- **npm** (comes with Node.js)

## How to Run

### 1. Clone the repository

```bash
git clone https://github.com/m80509898-crypto/my-project.git
cd my-project
```

### 2. Set up the backend

```bash
cd backend
npm install
```

### 3. Configure environment variables

Edit `backend/.env` and set your MongoDB connection string:

```env
MONGODB_URI=mongodb://localhost:27017/library_management
JWT_SECRET=your_secret_key_here
PORT=5000
```

For **MongoDB Atlas** (cloud), use your Atlas connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/library_management
```

### 4. Seed the database (optional)

Populate the database with sample books:

```bash
node seed.js
```

### 5. Start the server

```bash
npm start
```

### 6. Open in browser

Navigate to: **http://localhost:5000**

- The frontend is served automatically by Express
- Register a new account and start browsing!

## API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:---:|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user profile | Yes |
| GET | `/api/books` | Get all books (supports `?category=` and `?search=` query params) | No |
| GET | `/api/books/:id` | Get single book | No |
| POST | `/api/books` | Add new book | Yes |
| POST | `/api/books/:id/favorite` | Toggle book favorite | Yes |
| GET | `/api/books/user/favorites` | Get user's favorites | Yes |

## Tech Stack

- **Frontend**: HTML5, CSS3 (Flexbox, Grid, CSS Variables), Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Auth**: JWT (JSON Web Tokens) + bcrypt password hashing
- **Icons**: Font Awesome 6
- **Fonts**: Google Fonts (Inter)
