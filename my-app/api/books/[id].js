import fs from 'node:fs';
import path from 'node:path';

let cachedBooks;

function getBooks() {
  if (!cachedBooks) {
    const dbPath = path.join(process.cwd(), 'db.json');
    cachedBooks = JSON.parse(fs.readFileSync(dbPath, 'utf8')).books;
  }
  return cachedBooks;
}

export default function handler(request, response) {
  const books = getBooks();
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
