/**
 * seed.js - Database seeder script
 * Populates the database with sample books across all categories
 * Run with: node seed.js
 */

const mongoose = require('mongoose');
require('dotenv').config();
const Book = require('./models/Book');

// Sample book data covering all four categories
const sampleBooks = [
  // Novels
  {
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    category: 'novels',
    imageUrl: 'https://covers.openlibrary.org/b/id/8228691-L.jpg',
    description: 'A classic novel of racial injustice and childhood innocence in the American South, told through the eyes of young Scout Finch as her father defends a Black man wrongly accused of a crime.'
  },
  {
    title: '1984',
    author: 'George Orwell',
    category: 'novels',
    imageUrl: 'https://covers.openlibrary.org/b/id/7222246-L.jpg',
    description: 'A dystopian masterpiece depicting a totalitarian society under constant surveillance, where truth is manipulated and individuality is crushed by the all-powerful Party led by Big Brother.'
  },
  {
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    category: 'novels',
    imageUrl: 'https://covers.openlibrary.org/b/id/12645114-L.jpg',
    description: 'A witty and romantic novel following Elizabeth Bennet as she navigates love, class, and family in Regency-era England, ultimately finding love with the proud Mr. Darcy.'
  },
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: 'novels',
    imageUrl: 'https://covers.openlibrary.org/b/id/12758894-L.jpg',
    description: 'A tale of wealth, love, and the American Dream set in the Jazz Age, following the mysterious Jay Gatsby and his obsessive pursuit of the beautiful Daisy Buchanan.'
  },
  {
    title: 'One Hundred Years of Solitude',
    author: 'Gabriel García Márquez',
    category: 'novels',
    imageUrl: 'https://covers.openlibrary.org/b/id/11153373-L.jpg',
    description: 'A landmark of magical realism tracing seven generations of the Buendía family in the mythical town of Macondo, weaving together love, war, and the passage of time.'
  },
  {
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    category: 'novels',
    imageUrl: 'https://covers.openlibrary.org/b/id/8231488-L.jpg',
    description: 'The iconic coming-of-age story of Holden Caulfield, a disenchanted teenager wandering through New York City, grappling with alienation, identity, and the phoniness of the adult world.'
  },

  // Scientific Books
  {
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    category: 'scientific',
    imageUrl: 'https://covers.openlibrary.org/b/id/8578289-L.jpg',
    description: 'A groundbreaking exploration of the universe — from the Big Bang to black holes — written in accessible language by one of the most brilliant physicists of our time.'
  },
  {
    title: 'The Origin of Species',
    author: 'Charles Darwin',
    category: 'scientific',
    imageUrl: 'https://covers.openlibrary.org/b/id/8235532-L.jpg',
    description: 'Darwin\'s revolutionary work introducing the theory of evolution by natural selection, fundamentally changing our understanding of life on Earth and the diversity of species.'
  },
  {
    title: 'Cosmos',
    author: 'Carl Sagan',
    category: 'scientific',
    imageUrl: 'https://covers.openlibrary.org/b/id/8539204-L.jpg',
    description: 'A magnificent journey through the universe exploring the origin and evolution of life, the nature of the cosmos, and humanity\'s place in the vast expanse of space.'
  },
  {
    title: 'The Selfish Gene',
    author: 'Richard Dawkins',
    category: 'scientific',
    imageUrl: 'https://covers.openlibrary.org/b/id/6957702-L.jpg',
    description: 'A revolutionary look at evolution from the gene\'s perspective, introducing the concept of the "selfish gene" and the idea of memes as cultural units of information.'
  },
  {
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    category: 'scientific',
    imageUrl: 'https://covers.openlibrary.org/b/id/8409886-L.jpg',
    description: 'An epic narrative of human history from the Stone Age to the Silicon Age, exploring how Homo sapiens came to dominate the Earth through cognitive, agricultural, and scientific revolutions.'
  },
  {
    title: 'The Structure of Scientific Revolutions',
    author: 'Thomas S. Kuhn',
    category: 'scientific',
    imageUrl: 'https://covers.openlibrary.org/b/id/329297-L.jpg',
    description: 'A seminal work in the philosophy of science that introduced the concept of "paradigm shifts," forever changing how we understand the progress and nature of scientific discovery.'
  },

  // Religious Books
  {
    title: 'The Quran: A New Translation',
    author: 'M.A.S. Abdel Haleem',
    category: 'religious',
    imageUrl: 'https://covers.openlibrary.org/b/id/8091016-L.jpg',
    description: 'A clear and accessible modern English translation of the Holy Quran, capturing the beauty, power, and meaning of the original Arabic text for contemporary readers.'
  },
  {
    title: 'Mere Christianity',
    author: 'C.S. Lewis',
    category: 'religious',
    imageUrl: 'https://covers.openlibrary.org/b/id/12818846-L.jpg',
    description: 'C.S. Lewis\'s compelling and logical argument for the Christian faith, adapted from his famous BBC radio broadcasts during World War II, exploring morality and the nature of God.'
  },
  {
    title: 'The Art of Happiness',
    author: 'Dalai Lama',
    category: 'religious',
    imageUrl: 'https://covers.openlibrary.org/b/id/172577-L.jpg',
    description: 'A profound exploration of the nature of happiness through conversations between the Dalai Lama and psychiatrist Howard Cutler, blending Eastern spiritual wisdom with Western psychology.'
  },
  {
    title: 'Man\'s Search for Meaning',
    author: 'Viktor E. Frankl',
    category: 'religious',
    imageUrl: 'https://covers.openlibrary.org/b/id/10391804-L.jpg',
    description: 'A profound memoir of survival in Nazi concentration camps and a philosophical exploration of finding meaning in all forms of existence, even the most brutal ones.'
  },
  {
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    category: 'religious',
    imageUrl: 'https://covers.openlibrary.org/b/id/7892577-L.jpg',
    description: 'A spiritual fable about Santiago, a young shepherd who dreams of finding treasure in Egypt, and discovers that the journey itself and listening to one\'s heart are the true treasures.'
  },
  {
    title: 'Rumi: The Book of Love',
    author: 'Coleman Barks',
    category: 'religious',
    imageUrl: 'https://covers.openlibrary.org/b/id/193823-L.jpg',
    description: 'A collection of Rumi\'s most beloved mystical poems about love, translated into English, capturing the Sufi master\'s profound spiritual insights about the divine nature of love.'
  },

  // Grammar Books
  {
    title: 'The Elements of Style',
    author: 'William Strunk Jr. & E.B. White',
    category: 'grammar',
    imageUrl: 'https://covers.openlibrary.org/b/id/12783408-L.jpg',
    description: 'The definitive guide to English writing style and grammar, offering timeless rules and principles for clear, concise writing. A must-read for every writer and student.'
  },
  {
    title: 'Eats, Shoots & Leaves',
    author: 'Lynne Truss',
    category: 'grammar',
    imageUrl: 'https://covers.openlibrary.org/b/id/634814-L.jpg',
    description: 'A witty and entertaining guide to punctuation that makes the rules of commas, apostrophes, and semicolons both fun and memorable, championing the cause of proper English.'
  },
  {
    title: 'English Grammar in Use',
    author: 'Raymond Murphy',
    category: 'grammar',
    imageUrl: 'https://covers.openlibrary.org/b/id/8231917-L.jpg',
    description: 'The world\'s best-selling grammar book for intermediate learners, providing clear explanations with practice exercises covering all essential grammar topics for English learners.'
  },
  {
    title: 'Woe Is I',
    author: 'Patricia T. O\'Conner',
    category: 'grammar',
    imageUrl: 'https://covers.openlibrary.org/b/id/195304-L.jpg',
    description: 'A fun, friendly guide to better English that tackles the most common grammar mistakes with humor, making it easy to learn the rules of proper English usage.'
  },
  {
    title: 'On Writing Well',
    author: 'William Zinsser',
    category: 'grammar',
    imageUrl: 'https://covers.openlibrary.org/b/id/8301709-L.jpg',
    description: 'An essential guide to writing nonfiction clearly and effectively, covering everything from simplicity and clutter to style, audience, and the craft of writing across genres.'
  },
  {
    title: 'The Sense of Style',
    author: 'Steven Pinker',
    category: 'grammar',
    imageUrl: 'https://covers.openlibrary.org/b/id/7652736-L.jpg',
    description: 'A modern, scientific approach to writing style by a renowned linguist, combining cognitive science with practical advice to help writers produce clear, coherent, and stylish prose.'
  }
];

// Connect to MongoDB and seed data
async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing books
    await Book.deleteMany({});
    console.log('Cleared existing books');

    // Insert sample books
    await Book.insertMany(sampleBooks);
    console.log(`Seeded ${sampleBooks.length} books successfully!`);

    await mongoose.disconnect();
    console.log('Done. Database disconnected.');
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
}

seedDatabase();
