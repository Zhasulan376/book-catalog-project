export function filterBooks(books, search, genre) {
  const query = search.trim().toLowerCase();
  return books.filter((book) => {
    const matchesGenre = genre === 'All' || book.genre === genre;
    const matchesSearch = `${book.title} ${book.author}`.toLowerCase().includes(query);
    return matchesGenre && matchesSearch;
  });
}

export function sortBooks(books, sort) {
  return [...books].sort((left, right) => {
    if (sort === 'rating') return right.rating - left.rating;
    if (sort === 'year') return right.year - left.year;
    return left.title.localeCompare(right.title);
  });
}

export function getGenres(books) {
  return ['All', ...new Set(books.map((book) => book.genre).filter(Boolean))];
}
