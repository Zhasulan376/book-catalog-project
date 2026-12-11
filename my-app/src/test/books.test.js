import { describe, expect, it } from 'vitest';
import { filterBooks, getGenres, sortBooks } from '../utils/books';

const books = [
  { id: '1', title: 'Dune', author: 'Frank Herbert', genre: 'Sci-Fi', year: 1965, rating: 4.7 },
  { id: '2', title: 'Atomic Habits', author: 'James Clear', genre: 'Self-Growth', year: 2018, rating: 4.9 },
];

describe('book utilities', () => {
  it('filters books by title or author', () => {
    expect(filterBooks(books, 'dune', 'All')).toHaveLength(1);
  });

  it('filters books by genre', () => {
    expect(filterBooks(books, '', 'Sci-Fi')).toEqual([books[0]]);
  });

  it('sorts books by rating and derives genres', () => {
    expect(sortBooks(books, 'rating')[0].title).toBe('Atomic Habits');
    expect(getGenres(books)).toEqual(['All', 'Sci-Fi', 'Self-Growth']);
  });
});
