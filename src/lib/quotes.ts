// Inspirational quotes for admin dashboard

export interface Quote {
  text: string;
  author: string;
}

export const quotes: Quote[] = [
  {
    text: 'Success is not final, failure is not fatal: it is the courage to continue that counts.',
    author: 'Winston Churchill',
  },
  {
    text: 'The way to get started is to quit talking and begin doing.',
    author: 'Walt Disney',
  },
  {
    text: 'Innovation distinguishes between a leader and a follower.',
    author: 'Steve Jobs',
  },
  {
    text: 'The only way to do great work is to love what you do.',
    author: 'Steve Jobs',
  },
  {
    text: 'Don\'t be afraid to give up the good to go for the great.',
    author: 'John D. Rockefeller',
  },
  {
    text: 'The future belongs to those who believe in the beauty of their dreams.',
    author: 'Eleanor Roosevelt',
  },
  {
    text: 'It is during our darkest moments that we must focus to see the light.',
    author: 'Aristotle',
  },
  {
    text: 'The only limit to our realization of tomorrow will be our doubts of today.',
    author: 'Franklin D. Roosevelt',
  },
  {
    text: 'Success usually comes to those who are too busy to be looking for it.',
    author: 'Henry David Thoreau',
  },
  {
    text: 'The way to get started is to quit talking and begin doing.',
    author: 'Walt Disney',
  },
  {
    text: 'Don\'t let yesterday take up too much of today.',
    author: 'Will Rogers',
  },
  {
    text: 'You learn more from failure than from success. Don\'t let it stop you. Failure builds character.',
    author: 'Unknown',
  },
  {
    text: 'If you are working on something exciting that you really care about, you don\'t have to be pushed. The vision pulls you.',
    author: 'Steve Jobs',
  },
  {
    text: 'People who are crazy enough to think they can change the world, are the ones who do.',
    author: 'Rob Siltanen',
  },
  {
    text: 'We may encounter many defeats but we must not be defeated.',
    author: 'Maya Angelou',
  },
];

/**
 * Get a random quote, or cycle through quotes based on localStorage
 */
export function getQuote(): Quote {
  if (typeof window === 'undefined') {
    return quotes[0]; // Return first quote on server
  }

  try {
    const stored = localStorage.getItem('admin-quote-index');
    let index = stored ? parseInt(stored, 10) : 0;
    
    // Cycle to next quote
    index = (index + 1) % quotes.length;
    localStorage.setItem('admin-quote-index', index.toString());
    
    return quotes[index];
  } catch {
    // Fallback to random if localStorage fails
    return quotes[Math.floor(Math.random() * quotes.length)];
  }
}

