/* ============================================================
   BookVerse — Library Website JavaScript
   ============================================================ */

// ==================== BOOK DATA ====================
const books = [
  // --- Novels ---
  {
    id: 1,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    category: "novels",
    description: "A gripping tale of racial injustice and childhood innocence in the American South. Through the eyes of Scout Finch, we witness her father Atticus defend a Black man accused of a terrible crime.",
    cover: "https://picsum.photos/seed/book1/400/600"
  },
  {
    id: 2,
    title: "1984",
    author: "George Orwell",
    category: "novels",
    description: "A dystopian masterpiece about a totalitarian society where Big Brother watches everything. Winston Smith dares to dream of freedom in a world where independent thinking is a crime.",
    cover: "https://picsum.photos/seed/book2/400/600"
  },
  {
    id: 3,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    category: "novels",
    description: "A witty and romantic novel following Elizabeth Bennet as she navigates love, class, and family in Regency-era England. The complex relationship with Mr. Darcy remains timelessly captivating.",
    cover: "https://picsum.photos/seed/book3/400/600"
  },
  {
    id: 4,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    category: "novels",
    description: "Set in the Jazz Age, this novel explores themes of wealth, love, and the American Dream through the enigmatic Jay Gatsby and his obsessive pursuit of Daisy Buchanan.",
    cover: "https://picsum.photos/seed/book4/400/600"
  },
  {
    id: 5,
    title: "One Hundred Years of Solitude",
    author: "Gabriel García Márquez",
    category: "novels",
    description: "A landmark of magical realism that follows the Buendía family through seven generations in the mythical town of Macondo, blending the extraordinary with the everyday.",
    cover: "https://picsum.photos/seed/book5/400/600"
  },
  {
    id: 6,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    category: "novels",
    description: "Holden Caulfield's iconic journey through New York City captures the angst, alienation, and search for authenticity that defines adolescence.",
    cover: "https://picsum.photos/seed/book6/400/600"
  },
  {
    id: 7,
    title: "Brave New World",
    author: "Aldous Huxley",
    category: "novels",
    description: "A chilling vision of a future society where people are genetically engineered, conditioned, and controlled through pleasure rather than pain.",
    cover: "https://picsum.photos/seed/book7/400/600"
  },
  {
    id: 8,
    title: "Anna Karenina",
    author: "Leo Tolstoy",
    category: "novels",
    description: "Tolstoy's sweeping epic of love, betrayal, and society in Imperial Russia. Anna's tragic affair with Count Vronsky unfolds against a richly detailed world.",
    cover: "https://picsum.photos/seed/book8/400/600"
  },
  {
    id: 9,
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "novels",
    description: "A philosophical tale about Santiago, a young shepherd who travels from Spain to Egypt in search of treasure, discovering that the journey itself is the true reward.",
    cover: "https://picsum.photos/seed/book9/400/600"
  },
  {
    id: 10,
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    category: "novels",
    description: "A psychological masterpiece exploring guilt, morality, and redemption through Raskolnikov, a young man who commits murder and grapples with the consequences.",
    cover: "https://picsum.photos/seed/book10/400/600"
  },

  // --- Scientific ---
  {
    id: 11,
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    category: "scientific",
    description: "Hawking's groundbreaking work makes complex concepts like black holes, the Big Bang, and the nature of time accessible to everyone, reshaping how we understand the universe.",
    cover: "https://picsum.photos/seed/sci1/400/600"
  },
  {
    id: 12,
    title: "Cosmos",
    author: "Carl Sagan",
    category: "scientific",
    description: "A magnificent journey through the universe exploring the evolution of galaxies, stars, and life itself. Sagan's poetic prose inspires wonder about our place in the cosmos.",
    cover: "https://picsum.photos/seed/sci2/400/600"
  },
  {
    id: 13,
    title: "The Selfish Gene",
    author: "Richard Dawkins",
    category: "scientific",
    description: "A revolutionary look at evolution from the gene's perspective. Dawkins argues that genes, not organisms, are the true units of natural selection.",
    cover: "https://picsum.photos/seed/sci3/400/600"
  },
  {
    id: 14,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    category: "scientific",
    description: "An ambitious exploration of human history from the Stone Age to the present, examining how biology and history have shaped our societies, cultures, and identities.",
    cover: "https://picsum.photos/seed/sci4/400/600"
  },
  {
    id: 15,
    title: "The Origin of Species",
    author: "Charles Darwin",
    category: "scientific",
    description: "Darwin's seminal work that introduced the theory of evolution by natural selection, forever changing our understanding of life on Earth.",
    cover: "https://picsum.photos/seed/sci5/400/600"
  },
  {
    id: 16,
    title: "Silent Spring",
    author: "Rachel Carson",
    category: "scientific",
    description: "The book that launched the modern environmental movement. Carson's meticulous research revealed the devastating effects of pesticides on ecosystems and human health.",
    cover: "https://picsum.photos/seed/sci6/400/600"
  },
  {
    id: 17,
    title: "The Structure of Scientific Revolutions",
    author: "Thomas Kuhn",
    category: "scientific",
    description: "A groundbreaking analysis of how scientific progress occurs not gradually but through paradigm shifts that fundamentally change how we see the world.",
    cover: "https://picsum.photos/seed/sci7/400/600"
  },
  {
    id: 18,
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    category: "scientific",
    description: "Nobel laureate Kahneman reveals the two systems that drive the way we think — the fast, intuitive system and the slow, deliberate one — and how they shape our judgments.",
    cover: "https://picsum.photos/seed/sci8/400/600"
  },
  {
    id: 19,
    title: "The Double Helix",
    author: "James Watson",
    category: "scientific",
    description: "A personal account of the discovery of DNA's structure, offering a candid look at the competitive world of scientific research and the race to unlock life's code.",
    cover: "https://picsum.photos/seed/sci9/400/600"
  },
  {
    id: 20,
    title: "Astrophysics for People in a Hurry",
    author: "Neil deGrasse Tyson",
    category: "scientific",
    description: "A concise and engaging tour of the universe, from the Big Bang to dark energy, perfect for anyone who wants to understand the cosmos without a physics degree.",
    cover: "https://picsum.photos/seed/sci10/400/600"
  },

  // --- Religious ---
  {
    id: 21,
    title: "The Holy Quran",
    author: "Divine Revelation",
    category: "religious",
    description: "The central religious text of Islam, believed to be the word of God revealed to Prophet Muhammad. It serves as a complete guide for spiritual and moral living.",
    cover: "https://picsum.photos/seed/rel1/400/600"
  },
  {
    id: 22,
    title: "Riyad as-Salihin",
    author: "Imam Al-Nawawi",
    category: "religious",
    description: "A compilation of verses from the Quran and hadith covering every aspect of Islamic belief and conduct. One of the most widely read books of hadith literature.",
    cover: "https://picsum.photos/seed/rel2/400/600"
  },
  {
    id: 23,
    title: "In the Footsteps of the Prophet",
    author: "Tariq Ramadan",
    category: "religious",
    description: "A thoughtful biography of Prophet Muhammad that draws spiritual and ethical lessons from his life, making his teachings relevant to the modern world.",
    cover: "https://picsum.photos/seed/rel3/400/600"
  },
  {
    id: 24,
    title: "The Book of Healing",
    author: "Ibn Sina (Avicenna)",
    category: "religious",
    description: "A monumental scientific and philosophical encyclopedia that bridges Islamic theology with Greek philosophy, covering logic, natural sciences, and metaphysics.",
    cover: "https://picsum.photos/seed/rel4/400/600"
  },
  {
    id: 25,
    title: "Ihya Ulum al-Din",
    author: "Imam Al-Ghazali",
    category: "religious",
    description: "The Revival of the Religious Sciences — a comprehensive guide to Islamic spirituality covering worship, daily life, self-purification, and the path to God.",
    cover: "https://picsum.photos/seed/rel5/400/600"
  },
  {
    id: 26,
    title: "The Sealed Nectar",
    author: "Safiur Rahman Mubarakpuri",
    category: "religious",
    description: "An award-winning biography of Prophet Muhammad, praised for its accuracy, comprehensive coverage, and engaging narrative of the Prophet's life and mission.",
    cover: "https://picsum.photos/seed/rel6/400/600"
  },
  {
    id: 27,
    title: "Don't Be Sad",
    author: "Aaidh ibn Abdullah al-Qarni",
    category: "religious",
    description: "An uplifting guide that combines Islamic teachings with practical advice on overcoming sadness, finding inner peace, and living a content and meaningful life.",
    cover: "https://picsum.photos/seed/rel7/400/600"
  },
  {
    id: 28,
    title: "Tafsir Ibn Kathir",
    author: "Ibn Kathir",
    category: "religious",
    description: "One of the most respected and comprehensive commentaries on the Holy Quran, providing historical context, linguistic analysis, and scholarly interpretation.",
    cover: "https://picsum.photos/seed/rel8/400/600"
  },
  {
    id: 29,
    title: "The Fundamentals of Tawheed",
    author: "Abu Ameenah Bilal Philips",
    category: "religious",
    description: "A clear and systematic explanation of Islamic monotheism (Tawheed), addressing its categories, significance, and the dangers of deviation from pure worship.",
    cover: "https://picsum.photos/seed/rel9/400/600"
  },
  {
    id: 30,
    title: "Fortress of the Muslim",
    author: "Sa'id bin Ali Al-Qahtani",
    category: "religious",
    description: "A pocket-sized collection of essential Islamic supplications (du'as) for every occasion, drawn from the Quran and authentic hadith traditions.",
    cover: "https://picsum.photos/seed/rel10/400/600"
  },

  // --- Grammar ---
  {
    id: 31,
    title: "The Elements of Style",
    author: "Strunk & White",
    category: "grammar",
    description: "The classic guide to English writing style. Concise and authoritative, it covers fundamental rules of usage, composition, and form that every writer should know.",
    cover: "https://picsum.photos/seed/gram1/400/600"
  },
  {
    id: 32,
    title: "Eats, Shoots & Leaves",
    author: "Lynne Truss",
    category: "grammar",
    description: "A witty and entertaining exploration of punctuation that shows how a misplaced comma can change meaning entirely. A must-read for language lovers.",
    cover: "https://picsum.photos/seed/gram2/400/600"
  },
  {
    id: 33,
    title: "English Grammar in Use",
    author: "Raymond Murphy",
    category: "grammar",
    description: "The world's best-selling grammar reference and practice book for intermediate learners. Clear explanations and extensive exercises make grammar accessible.",
    cover: "https://picsum.photos/seed/gram3/400/600"
  },
  {
    id: 34,
    title: "Woe Is I",
    author: "Patricia T. O'Conner",
    category: "grammar",
    description: "A fun and friendly guide to better English that tackles common grammar mistakes with humor and practical advice. Perfect for anyone who wants to write more clearly.",
    cover: "https://picsum.photos/seed/gram4/400/600"
  },
  {
    id: 35,
    title: "The Blue Book of Grammar",
    author: "Jane Straus",
    category: "grammar",
    description: "A comprehensive and easy-to-use guide covering grammar, punctuation, and usage rules with clear examples and quizzes to test your understanding.",
    cover: "https://picsum.photos/seed/gram5/400/600"
  },
  {
    id: 36,
    title: "Practical English Usage",
    author: "Michael Swan",
    category: "grammar",
    description: "An indispensable reference for teachers and advanced learners, addressing over 600 points of grammar, vocabulary, and pronunciation that cause difficulty.",
    cover: "https://picsum.photos/seed/gram6/400/600"
  },
  {
    id: 37,
    title: "Understanding English Grammar",
    author: "Martha Kolln",
    category: "grammar",
    description: "A thorough introduction to English grammar that goes beyond rules to explore how language works, helping readers understand the logic behind grammatical structures.",
    cover: "https://picsum.photos/seed/gram7/400/600"
  },
  {
    id: 38,
    title: "The Grammar Book",
    author: "Diane Larsen-Freeman",
    category: "grammar",
    description: "An essential ESL/EFL reference that explains English grammar from a teaching perspective, offering insights into why learners make common errors.",
    cover: "https://picsum.photos/seed/gram8/400/600"
  },
  {
    id: 39,
    title: "Word Power Made Easy",
    author: "Norman Lewis",
    category: "grammar",
    description: "A time-tested vocabulary builder that teaches thousands of words through engaging exercises, etymology, and word families. Ideal for building language mastery.",
    cover: "https://picsum.photos/seed/gram9/400/600"
  },
  {
    id: 40,
    title: "On Writing Well",
    author: "William Zinsser",
    category: "grammar",
    description: "The definitive guide to nonfiction writing. Zinsser teaches clarity, simplicity, and the craft of writing well, with timeless advice for writers at any level.",
    cover: "https://picsum.photos/seed/gram10/400/600"
  }
];

// ==================== STATE ====================
// Track favorited book IDs using a Set for fast lookups
const favorites = new Set();

// ==================== DOM REFERENCES ====================
const navbar       = document.getElementById('navbar');
const navToggle    = document.getElementById('navToggle');
const navLinks     = document.getElementById('navLinks');
const searchInput  = document.getElementById('searchInput');
const searchBtn    = document.getElementById('searchBtn');
const bookOverlay  = document.getElementById('bookOverlay');
const overlayClose = document.getElementById('overlayClose');

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', () => {
  renderCarousels();
  renderCategoryGrids();
  setupNavigation();
  setupCarouselArrows();
  setupSearch();
  setupOverlay();
  setupScrollEffects();
});

// ==================== RENDER FUNCTIONS ====================

/**
 * Creates a book card element.
 * @param {Object} book - Book data object.
 * @param {number} index - Index for stagger animation delay.
 * @returns {HTMLElement} The card element.
 */
function createBookCard(book, index) {
  const card = document.createElement('div');
  card.className = 'book-card';
  card.style.animationDelay = `${index * 0.06}s`;

  const isFav = favorites.has(book.id);

  card.innerHTML = `
    <div class="book-card-image">
      <img src="${book.cover}" alt="${book.title}" loading="lazy" />
    </div>
    <div class="book-card-body">
      <button class="btn btn-favorite ${isFav ? 'favorited' : ''}" data-id="${book.id}" aria-label="Add to favorites">
        <i class="${isFav ? 'fas' : 'far'} fa-heart"></i> Favorite
      </button>
      <button class="btn btn-read" data-id="${book.id}" aria-label="Read more">
        <i class="fas fa-book-reader"></i> Read
      </button>
    </div>
  `;

  // Favorite button handler
  const favBtn = card.querySelector('.btn-favorite');
  favBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFavorite(book.id, favBtn);
  });

  // Read button handler — opens overlay
  const readBtn = card.querySelector('.btn-read');
  readBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openOverlay(book);
  });

  return card;
}

/**
 * Renders horizontal carousels on the home page.
 */
function renderCarousels() {
  const categories = ['novels', 'scientific', 'religious', 'grammar'];

  categories.forEach((cat) => {
    const track = document.getElementById(`carousel-${cat}`);
    if (!track) return;

    const catBooks = books.filter((b) => b.category === cat);
    catBooks.forEach((book, i) => {
      track.appendChild(createBookCard(book, i));
    });
  });
}

/**
 * Renders grid layouts for individual category pages.
 */
function renderCategoryGrids() {
  const categories = ['novels', 'scientific', 'religious', 'grammar'];

  categories.forEach((cat) => {
    const grid = document.getElementById(`grid-${cat}`);
    if (!grid) return;

    const catBooks = books.filter((b) => b.category === cat);
    catBooks.forEach((book, i) => {
      grid.appendChild(createBookCard(book, i));
    });
  });
}

// ==================== NAVIGATION ====================

/**
 * Sets up SPA-style page navigation.
 */
function setupNavigation() {
  // Collect all navigation triggers (navbar links, footer links, view-all links)
  document.querySelectorAll('[data-page]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.getAttribute('data-page');
      navigateTo(page);
    });
  });
}

/**
 * Navigates to a specific page section.
 * @param {string} page - Page identifier (home, novels, scientific, religious, grammar).
 */
function navigateTo(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach((p) => p.classList.remove('active'));

  // Show the target page
  const target = document.getElementById(`page-${page}`);
  if (target) {
    target.classList.add('active');
    // Re-trigger card animations
    target.querySelectorAll('.book-card').forEach((card, i) => {
      card.style.animation = 'none';
      card.offsetHeight; // force reflow
      card.style.animation = '';
      card.style.animationDelay = `${i * 0.06}s`;
    });
  }

  // Update active nav link
  document.querySelectorAll('.nav-link').forEach((l) => l.classList.remove('active'));
  document.querySelectorAll(`.nav-link[data-page="${page}"]`).forEach((l) => l.classList.add('active'));

  // Show/hide hero
  const hero = document.getElementById('hero');
  if (page === 'home') {
    hero.classList.remove('hero-hidden');
  } else {
    hero.classList.add('hero-hidden');
  }

  // Close mobile nav
  navLinks.classList.remove('open');
  navToggle.classList.remove('open');

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== CAROUSEL ARROWS ====================

/**
 * Sets up left/right arrow click handlers for all carousels.
 */
function setupCarouselArrows() {
  document.querySelectorAll('.carousel-wrapper').forEach((wrapper) => {
    const track = wrapper.querySelector('.carousel-track');
    const leftArrow = wrapper.querySelector('.arrow-left');
    const rightArrow = wrapper.querySelector('.arrow-right');

    // Scroll amount = roughly 3 book cards
    const scrollAmount = 660;

    leftArrow.addEventListener('click', () => {
      track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    rightArrow.addEventListener('click', () => {
      track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
  });
}

// ==================== FAVORITES ====================

/**
 * Toggles a book's favorite status.
 * @param {number} id - Book ID.
 * @param {HTMLElement} btn - The clicked favorite button.
 */
function toggleFavorite(id, btn) {
  if (favorites.has(id)) {
    favorites.delete(id);
    btn.classList.remove('favorited');
    btn.querySelector('i').className = 'far fa-heart';
  } else {
    favorites.add(id);
    btn.classList.add('favorited');
    btn.querySelector('i').className = 'fas fa-heart';
  }

  // Sync all instances of this book's favorite button across the page
  document.querySelectorAll(`.btn-favorite[data-id="${id}"]`).forEach((b) => {
    if (favorites.has(id)) {
      b.classList.add('favorited');
      b.querySelector('i').className = 'fas fa-heart';
    } else {
      b.classList.remove('favorited');
      b.querySelector('i').className = 'far fa-heart';
    }
  });
}

// ==================== SEARCH ====================

/**
 * Sets up search functionality.
 */
function setupSearch() {
  const performSearch = () => {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) return;

    const results = books.filter(
      (b) =>
        b.title.toLowerCase().includes(query) ||
        b.author.toLowerCase().includes(query) ||
        b.category.toLowerCase().includes(query)
    );

    // Render results in the search page
    const grid = document.getElementById('grid-search');
    const info = document.getElementById('searchResultsInfo');
    grid.innerHTML = '';
    info.textContent = `Showing ${results.length} result${results.length !== 1 ? 's' : ''} for "${searchInput.value.trim()}"`;

    if (results.length === 0) {
      grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#999;padding:3rem 0;font-size:1.1rem;">No books found. Try a different search term.</p>';
    } else {
      results.forEach((book, i) => {
        grid.appendChild(createBookCard(book, i));
      });
    }

    navigateTo('search');
  };

  searchBtn.addEventListener('click', performSearch);
  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
  });
}

// ==================== OVERLAY ====================

/**
 * Sets up the book detail overlay (open/close).
 */
function setupOverlay() {
  overlayClose.addEventListener('click', closeOverlay);

  bookOverlay.addEventListener('click', (e) => {
    if (e.target === bookOverlay) closeOverlay();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeOverlay();
  });
}

/**
 * Opens the book detail overlay with the given book's data.
 * @param {Object} book - Book data object.
 */
function openOverlay(book) {
  document.getElementById('overlayImg').src = book.cover;
  document.getElementById('overlayImg').alt = book.title;
  document.getElementById('overlayTitle').textContent = book.title;
  document.getElementById('overlayAuthor').textContent = book.author;
  document.getElementById('overlayCategory').textContent = book.category;
  document.getElementById('overlayDesc').textContent = book.description;

  // Set up overlay favorite button
  const favBtn = document.getElementById('overlayFavBtn');
  const isFav = favorites.has(book.id);
  favBtn.className = `btn btn-favorite overlay-fav ${isFav ? 'favorited' : ''}`;
  favBtn.innerHTML = `<i class="${isFav ? 'fas' : 'far'} fa-heart"></i> ${isFav ? 'Favorited' : 'Add to Favorites'}`;

  // Remove old listener and add new one
  const newFavBtn = favBtn.cloneNode(true);
  favBtn.parentNode.replaceChild(newFavBtn, favBtn);
  newFavBtn.id = 'overlayFavBtn';
  newFavBtn.addEventListener('click', () => {
    toggleFavorite(book.id, newFavBtn);
    const nowFav = favorites.has(book.id);
    newFavBtn.innerHTML = `<i class="${nowFav ? 'fas' : 'far'} fa-heart"></i> ${nowFav ? 'Favorited' : 'Add to Favorites'}`;
  });

  bookOverlay.classList.add('visible');
  document.body.style.overflow = 'hidden';
}

/**
 * Closes the book detail overlay.
 */
function closeOverlay() {
  bookOverlay.classList.remove('visible');
  document.body.style.overflow = '';
}

// ==================== SCROLL EFFECTS ====================

/**
 * Sets up scroll-based UI effects (navbar background, hero shrink).
 */
function setupScrollEffects() {
  // Navbar toggle (mobile)
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Sticky navbar background on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ==================== HERO HIDE/SHOW FOR CATEGORY PAGES ====================
// When navigating away from home, we shrink the hero to a minimal topbar.
// This is handled via CSS class toggle in navigateTo().

// Add CSS rule dynamically for hero-hidden state
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  .hero.hero-hidden {
    min-height: auto;
    padding: 5rem 2rem 1.5rem;
  }
  .hero.hero-hidden .hero-content {
    display: none;
  }
`;
document.head.appendChild(styleSheet);
