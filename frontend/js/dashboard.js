/**
 * dashboard.js - Main dashboard functionality
 * Handles book display, categories, search, favorites, modals, and book addition
 */

// Store all books and user favorites for filtering and display
let allBooks = [];
let userFavorites = [];

// Category configuration with display names and icons
const categories = [
  { key: 'novels', name: 'Novels', icon: 'fa-feather-alt' },
  { key: 'scientific', name: 'Scientific Books', icon: 'fa-flask' },
  { key: 'religious', name: 'Religious Books', icon: 'fa-mosque' },
  { key: 'grammar', name: 'Grammar Books', icon: 'fa-spell-check' }
];

/**
 * Initialize dashboard on page load
 * Check authentication, display user info, load books and favorites
 */
(async function init() {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = 'index.html';
    return;
  }

  // Display logged-in username
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  document.getElementById('usernameDisplay').textContent = user.username || 'User';

  // Load books and favorites in parallel for faster initial load
  await Promise.all([loadBooks(), loadFavorites()]);
})();

/**
 * Fetch all books from the API
 */
async function loadBooks() {
  try {
    const res = await fetch(`${API_URL}/books`);
    const data = await res.json();
    allBooks = data;
    renderCategories(allBooks);
  } catch (error) {
    document.getElementById('mainDesk').innerHTML =
      '<div class="empty-state"><i class="fas fa-exclamation-circle"></i><p>Failed to load books. Please check your connection.</p></div>';
  }
}

/**
 * Fetch user's favorite book IDs from the API
 */
async function loadFavorites() {
  try {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_URL}/books/user/favorites`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    userFavorites = data.map(book => book._id);
  } catch (error) {
    userFavorites = [];
  }
}

/**
 * Render all book categories with horizontal carousels
 * @param {Array} books - Array of book objects to display
 * @param {string|null} filterCategory - Optional category to show only
 */
function renderCategories(books, filterCategory = null) {
  const mainDesk = document.getElementById('mainDesk');
  let html = '';

  const categoriesToRender = filterCategory
    ? categories.filter(c => c.key === filterCategory)
    : categories;

  categoriesToRender.forEach(cat => {
    const categoryBooks = books.filter(b => b.category === cat.key);

    html += `
      <section class="category-section" id="category-${cat.key}">
        <div class="category-header">
          <h2><i class="fas ${cat.icon}"></i> ${cat.name}</h2>
          <span class="book-count">${categoryBooks.length} book${categoryBooks.length !== 1 ? 's' : ''}</span>
        </div>
        <div class="carousel-wrapper">
          <button class="carousel-btn carousel-btn-left" onclick="scrollCarousel('${cat.key}', -1)">
            <i class="fas fa-chevron-left"></i>
          </button>
          <div class="carousel" id="carousel-${cat.key}">
            ${categoryBooks.length > 0
              ? categoryBooks.map(book => createBookCard(book)).join('')
              : '<div class="empty-category"><i class="fas fa-book"></i><p>No books in this category yet.</p></div>'
            }
          </div>
          <button class="carousel-btn carousel-btn-right" onclick="scrollCarousel('${cat.key}', 1)">
            <i class="fas fa-chevron-right"></i>
          </button>
        </div>
      </section>
    `;
  });

  if (!html) {
    html = '<div class="empty-state"><i class="fas fa-search"></i><p>No books found.</p></div>';
  }

  mainDesk.innerHTML = html;
}

/**
 * Create HTML for a single book card
 * @param {Object} book - Book data object
 * @returns {string} HTML string for the book card
 */
function createBookCard(book) {
  const isFav = userFavorites.includes(book._id);
  return `
    <div class="book-card">
      <div class="book-cover-wrapper">
        <img src="${book.imageUrl}" alt="${book.title}" class="book-cover"
             onerror="this.src='https://via.placeholder.com/200x280?text=No+Cover'">
      </div>
      <div class="book-card-body">
        <h3 class="book-title" title="${book.title}">${book.title}</h3>
        <p class="book-author">${book.author}</p>
        <div class="book-actions">
          <button class="btn btn-read" onclick="openReadModal('${book._id}')">
            <i class="fas fa-book-reader"></i> Read
          </button>
          <button class="btn btn-fav ${isFav ? 'favorited' : ''}" onclick="toggleFavorite('${book._id}', this)">
            <i class="fas fa-heart"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

/**
 * Scroll a category carousel left or right
 * @param {string} categoryKey - Category identifier
 * @param {number} direction - -1 for left, 1 for right
 */
function scrollCarousel(categoryKey, direction) {
  const carousel = document.getElementById(`carousel-${categoryKey}`);
  const scrollAmount = 300;
  carousel.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
}

/**
 * Open the read modal with book details
 * @param {string} bookId - ID of the book to display
 */
function openReadModal(bookId) {
  const book = allBooks.find(b => b._id === bookId);
  if (!book) return;

  document.getElementById('modalBookCover').src = book.imageUrl;
  document.getElementById('modalBookTitle').textContent = book.title;
  document.getElementById('modalBookAuthor').textContent = book.author;
  document.getElementById('modalBookCategory').textContent = book.category.charAt(0).toUpperCase() + book.category.slice(1);
  document.getElementById('modalBookDescription').textContent = book.description;

  const modal = document.getElementById('readModal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

/** Close the read modal */
function closeReadModal() {
  const modal = document.getElementById('readModal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

/**
 * Toggle a book's favorite status
 * @param {string} bookId - ID of the book
 * @param {HTMLElement} btn - The button element clicked
 */
async function toggleFavorite(bookId, btn) {
  const token = localStorage.getItem('token');
  if (!token) {
    alert('Please log in to add favorites.');
    return;
  }

  try {
    const res = await fetch(`${API_URL}/books/${bookId}/favorite`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();

    if (res.ok) {
      if (data.isFavorite) {
        btn.classList.add('favorited');
        userFavorites.push(bookId);
      } else {
        btn.classList.remove('favorited');
        userFavorites = userFavorites.filter(id => id !== bookId);
      }
    }
  } catch (error) {
    alert('Error updating favorites.');
  }
}

/** Open the Add Book modal */
function openAddBookModal() {
  document.getElementById('addBookModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

/** Close the Add Book modal */
function closeAddBookModal() {
  document.getElementById('addBookModal').classList.remove('active');
  document.body.style.overflow = '';
  document.getElementById('addBookForm').reset();
  document.getElementById('addBookMessage').textContent = '';
}

/**
 * Handle the Add Book form submission
 * Sends new book data to the API and refreshes the display
 */
async function handleAddBook(e) {
  e.preventDefault();
  const token = localStorage.getItem('token');

  const bookData = {
    title: document.getElementById('bookTitle').value,
    author: document.getElementById('bookAuthor').value,
    category: document.getElementById('bookCategory').value,
    imageUrl: document.getElementById('bookImage').value,
    description: document.getElementById('bookDescription').value
  };

  try {
    const res = await fetch(`${API_URL}/books`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(bookData)
    });

    const data = await res.json();

    if (res.ok) {
      const msgEl = document.getElementById('addBookMessage');
      msgEl.textContent = 'Book added successfully!';
      msgEl.className = 'auth-message success';

      // Reload books and close modal after short delay
      await loadBooks();
      setTimeout(() => closeAddBookModal(), 1000);
    } else {
      const msgEl = document.getElementById('addBookMessage');
      msgEl.textContent = data.message || 'Error adding book.';
      msgEl.className = 'auth-message error';
    }
  } catch (error) {
    const msgEl = document.getElementById('addBookMessage');
    msgEl.textContent = 'Network error. Please try again.';
    msgEl.className = 'auth-message error';
  }
}

/**
 * Handle search input - filters books by title in real-time
 * @param {string} query - Search query string
 */
function handleSearch(query) {
  if (!query.trim()) {
    renderCategories(allBooks);
    return;
  }
  const filtered = allBooks.filter(book =>
    book.title.toLowerCase().includes(query.toLowerCase())
  );
  renderCategories(filtered);
}

/**
 * Navigate to a specific category section or show all
 * @param {string} category - Category key or 'home' for all
 * @param {HTMLElement} el - The clicked navigation element
 */
function navigateTo(category, el) {
  // Update active nav item
  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
  if (el) el.classList.add('active');

  if (category === 'home') {
    renderCategories(allBooks);
  } else {
    renderCategories(allBooks, category);
  }

  // Close sidebar on mobile after navigation
  if (window.innerWidth <= 768) {
    document.getElementById('sidebar').classList.remove('open');
  }
}

/** Toggle sidebar visibility on mobile */
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

/** Handle user logout - clear stored data and redirect */
function handleLogout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}

// Close modals when clicking outside the modal content
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Close modals with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(modal => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    });
  }
});
