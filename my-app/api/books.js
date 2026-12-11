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
