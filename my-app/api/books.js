import { catalog } from './catalog.js';

let cachedBooks = catalog.map((book) => ({ ...book }));

async function fetchPublicCatalog() {
  const url = 'https://openlibrary.org/search.json?q=subject%3Afiction&limit=100&fields=title,author_name,first_publish_year,subject,isbn';
  const response = await fetch(url);
  if (!response.ok) throw new Error('Open Library unavailable');
  const data = await response.json();

  const dynamicBooks = (data.docs || [])
    .filter((book) => book.title && book.author_name?.length)
    .filter((book) => !catalog.some((item) => item.title.toLowerCase() === book.title.toLowerCase()))
    .slice(0, 70)
    .map((book, index) => {
      const isbn = book.isbn?.[0];
      const subjects = book.subject || [];
      return {
        id: String(100 + index),
        title: book.title,
        author: book.author_name[0],
        genre: subjects[0] || 'Fiction',
        year: book.first_publish_year || 2000,
        rating: Number((4.2 + (index % 7) * 0.1).toFixed(1)),
        pages: 200 + ((index * 37) % 350),
        coverColor: ['#111827', '#7c2d12', '#0369a1', '#15803d', '#713f12'][index % 5],
        cover: isbn ? `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg` : '',
        description: 'Public catalog record provided by Open Library.',
      };
    });

  return [...catalog.map((book) => ({ ...book })), ...dynamicBooks].slice(0, 100);
}

async function getBooks() {
  if (cachedBooks.length > catalog.length) return cachedBooks;
  try {
    cachedBooks = await fetchPublicCatalog();
  } catch {
    cachedBooks = catalog.map((book) => ({ ...book }));
  }
  return cachedBooks;
}

export default async function handler(request, response) {
  const books = await getBooks();

  response.setHeader('Content-Type', 'application/json');

  if (request.method === 'GET') {
    return response.status(200).json(books);
  }

  if (request.method === 'POST') {
    const body = request.body || {};
    const created = { ...body, id: String(Date.now()) };
    books.push(created);
    return response.status(201).json(created);
  }

  return response.status(405).json({ error: 'Method not allowed' });
}
