import { catalog } from '../catalog.js';

const cachedBooks = catalog.map((book) => ({ ...book }));

async function getBooks() {
  if (cachedBooks.length >= 100) return cachedBooks;
  try {
    const response = await fetch('https://openlibrary.org/search.json?q=subject%3Afiction&limit=100&fields=title,author_name,first_publish_year,subject,isbn');
    if (!response.ok) throw new Error('Open Library unavailable');
    const data = await response.json();
    const dynamicBooks = (data.docs || [])
      .filter((book) => book.title && book.author_name?.length)
      .filter((book) => !catalog.some((item) => item.title.toLowerCase() === book.title.toLowerCase()))
      .slice(0, 70)
      .map((book, index) => ({
        id: String(100 + index),
        title: book.title,
        author: book.author_name[0],
        genre: book.subject?.[0] || 'Fiction',
        year: book.first_publish_year || 2000,
        rating: Number((4.2 + (index % 7) * 0.1).toFixed(1)),
        pages: 200 + ((index * 37) % 350),
        coverColor: ['#111827', '#7c2d12', '#0369a1', '#15803d', '#713f12'][index % 5],
        cover: book.isbn?.[0] ? `https://covers.openlibrary.org/b/isbn/${book.isbn[0]}-L.jpg` : '',
        description: 'Public catalog record provided by Open Library.',
      }));
    cachedBooks.push(...dynamicBooks);
  } catch {
    return catalog.map((book) => ({ ...book }));
  }
  return cachedBooks;
}

export default async function handler(request, response) {
  const books = await getBooks();
  const id = request.query.id;
  const index = books.findIndex((book) => String(book.id) === String(id));

  response.setHeader('Content-Type', 'application/json');

  if (request.method === 'GET') {
    if (index === -1) return response.status(404).json({ error: 'Кітап табылмады' });
    return response.status(200).json(books[index]);
  }

  if (request.method === 'PATCH') {
    if (index === -1) return response.status(404).json({ error: 'Кітап табылмады' });
    books[index] = { ...books[index], ...(request.body || {}) };
    return response.status(200).json(books[index]);
  }

  if (request.method === 'DELETE') {
    if (index === -1) return response.status(404).json({ error: 'Кітап табылмады' });
    const deleted = books[index];
    books.splice(index, 1);
    return response.status(200).json(deleted);
  }

  return response.status(405).json({ error: 'Method not allowed' });
}
