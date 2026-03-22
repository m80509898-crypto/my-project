/**
 * favorites.js - Handles the Favorites page functionality
 * Displays user's saved favorite books and allows removal
 */

let favoriteBooks = [];

/**
 * Initialize favorites page on load
 * Check auth and load user's favorite books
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

  await loadFavorites();
})();

/**
 * Fetch and display user's favorite books
 */
async function loadFavorites() {
  const container = document.getElementById('favoritesContainer');
  const token = localStorage.getItem('token');

  try {
    const res = await fetch(`${API_URL}/books/user/favorites`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    favoriteBooks = data;

    if (favoriteBooks.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-heart-broken"></i>
          <h3>No Favorites Yet</h3>
          <p>Start exploring books and add your favorites!</p>
          <a href="dashboard.html" class="btn btn-primary">
            <i class="fas fa-arrow-left"></i> Back to Dashboard
          </a>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="favorites-grid">
        ${favoriteBooks.map(book => createFavoriteCard(book)).join('')}
      </div>
    `;
  } catch (error) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-exclamation-circle"></i>
        <p>Failed to load favorites. Please try again.</p>
      </div>
    `;
  }
}

/**
 * Create HTML for a favorite book card
 * @param {Object} book - Book data object
 * @returns {string} HTML string for the card
 */
function createFavoriteCard(book) {
  return `
    <div class="book-card" id="fav-card-${book._id}">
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
          <button class="btn btn-fav favorited" onclick="removeFavorite('${book._id}')">
            <i class="fas fa-heart"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

/**
 * Remove a book from favorites
 * @param {string} bookId - ID of the book to remove
 */
async function removeFavorite(bookId) {
  const token = localStorage.getItem('token');
  try {
    const res = await fetch(`${API_URL}/books/${bookId}/favorite`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (res.ok) {
      // Animate the card removal
      const card = document.getElementById(`fav-card-${bookId}`);
      if (card) {
        card.style.transform = 'scale(0.8)';
        card.style.opacity = '0';
        setTimeout(() => {
          loadFavorites(); // Reload the favorites list
        }, 300);
      }
    }
  } catch (error) {
    alert('Error removing favorite.');
  }
}

/**
 * Open read modal to view book details
 * @param {string} bookId - ID of the book to display
 */
function openReadModal(bookId) {
  const book = favoriteBooks.find(b => b._id === bookId);
  if (!book) return;

  document.getElementById('modalBookCover').src = book.imageUrl;
  document.getElementById('modalBookTitle').textContent = book.title;
  document.getElementById('modalBookAuthor').textContent = book.author;
  document.getElementById('modalBookCategory').textContent = book.category.charAt(0).toUpperCase() + book.category.slice(1);
  document.getElementById('modalBookDescription').textContent = book.description;

  document.getElementById('readModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

/** Close the read modal */
function closeReadModal() {
  document.getElementById('readModal').classList.remove('active');
  document.body.style.overflow = '';
}

/** Toggle sidebar on mobile */
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

/** Logout and redirect to login page */
function handleLogout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}

// Close modal when clicking overlay background
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(modal => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    });
  }
});
