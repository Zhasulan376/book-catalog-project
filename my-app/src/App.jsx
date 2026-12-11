import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';

const HomePage = lazy(() => import('./pages/HomePage'));
const BooksPage = lazy(() => import('./pages/BooksPage'));
const BookDetailsPage = lazy(() => import('./pages/BookDetailsPage'));
const FavouritesPage = lazy(() => import('./pages/FavouritesPage'));
const AddBookPage = lazy(() => import('./pages/AddBookPage'));
const FeedbackPage = lazy(() => import('./pages/FeedbackPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const API_URL = 'http://localhost:3001/books';

const initialForm = {
  title: '',
  author: '',
  genre: '',
  year: new Date().getFullYear(),
  rating: 4.5,
  pages: 250,
  description: '',
};

export function BookList() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const loadBooks = async () => {
    try {
      setError('');
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Серверден дерек алу мүмкін болмады');
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(loadBooks, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddBook = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.author.trim() || !form.genre.trim()) {
      setError('Кітап атауын, авторын және жанрын толтырыңыз.');
      return;
    }

    setSubmitting(true);
    setError('');

    const newBook = {
      title: form.title.trim(),
      author: form.author.trim(),
      genre: form.genre.trim(),
      year: Number(form.year) || new Date().getFullYear(),
      rating: Number(form.rating) || 0,
      pages: Number(form.pages) || 1,
      description: form.description.trim() || 'Сипаттама көрсетілмеген.',
    };

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBook),
      });
      if (!res.ok) throw new Error('Кітапты сақтау кезінде қате шықты');
      const created = await res.json();
      setBooks((prev) => [...prev, created]);
      setForm(initialForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteBook = async (id) => {
    try {
      setError('');
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Кітапты өшіру кезінде қате шықты');
      setBooks((prev) => prev.filter((book) => book.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const genres = ['All', ...new Set(books.map((b) => b.genre).filter(Boolean))];

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = genre === 'All' || book.genre === genre;
    return matchesSearch && matchesGenre;
  });

  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', padding: '24px', fontFamily: 'sans-serif' }}>
      <h1>Кітаптар каталогы</h1>

      {error && (
        <div
          style={{
            background: '#ffe5e5',
            color: '#900',
            padding: '10px 14px',
            borderRadius: '8px',
            marginBottom: '16px',
          }}
        >
          {error}
        </div>
      )}

      <form
        onSubmit={handleAddBook}
        style={{
          border: '1px solid #444',
          borderRadius: '10px',
          padding: '16px',
          marginBottom: '24px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
          gap: '12px',
        }}
      >
        <h3 style={{ gridColumn: '1 / -1', margin: 0 }}>Жаңа кітап қосу</h3>

        <input
          type="text"
          name="title"
          placeholder="Кітап атауы *"
          value={form.title}
          onChange={handleChange}
          style={{ padding: '8px 10px' }}
        />
        <input
          type="text"
          name="author"
          placeholder="Авторы *"
          value={form.author}
          onChange={handleChange}
          style={{ padding: '8px 10px' }}
        />
        <input
          type="text"
          name="genre"
          placeholder="Жанры (мыс: Fiction) *"
          value={form.genre}
          onChange={handleChange}
          style={{ padding: '8px 10px' }}
        />
        <input
          type="number"
          name="year"
          placeholder="Шыққан жылы"
          value={form.year}
          onChange={handleChange}
          style={{ padding: '8px 10px' }}
        />
        <input
          type="number"
          step="0.1"
          min="0"
          max="5"
          name="rating"
          placeholder="Рейтингі (0–5)"
          value={form.rating}
          onChange={handleChange}
          style={{ padding: '8px 10px' }}
        />
        <input
          type="number"
          min="1"
          name="pages"
          placeholder="Бет саны"
          value={form.pages}
          onChange={handleChange}
          style={{ padding: '8px 10px' }}
        />
        <input
          type="text"
          name="description"
          placeholder="Қысқаша сипаттамасы"
          value={form.description}
          onChange={handleChange}
          style={{ gridColumn: '1 / -1', padding: '8px 10px' }}
        />
        <button
          type="submit"
          disabled={submitting}
          style={{
            gridColumn: '1 / -1',
            padding: '10px 16px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          {submitting ? 'Сақталуда...' : '+ Кітап қосу'}
        </button>
      </form>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Атауы немесе авторы бойынша іздеу..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: '220px', padding: '8px 12px', fontSize: '16px' }}
        />
        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          style={{ padding: '8px 12px', fontSize: '16px' }}
        >
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Каталог жүктелуде...</p>
      ) : filteredBooks.length === 0 ? (
        <p>Сүзгіге сәйкес кітап табылмады.</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '16px',
          }}
        >
          {filteredBooks.map((book) => (
            <div
              key={book.id}
              style={{
                border: '1px solid #555',
                borderRadius: '10px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '10px',
              }}
            >
              <div>
                <h3 style={{ marginTop: 0 }}>{book.title}</h3>
                <p style={{ margin: '4px 0' }}>
                  <strong>Авторы:</strong> {book.author}
                </p>
                <p style={{ margin: '4px 0' }}>
                  <strong>Жанры:</strong> {book.genre} ({book.year})
                </p>
                <p style={{ margin: '4px 0' }}>
                  <strong>Рейтингі:</strong> {book.rating} / 5
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to={`/books/${book.id}`}>Толығырақ →</Link>
                <button
                  type="button"
                  onClick={() => handleDeleteBook(book.id)}
                  style={{
                    background: '#c92a2a',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '6px 10px',
                    cursor: 'pointer',
                  }}
                >
                  Өшіру
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Табылмады');
        return res.json();
      })
      .then((data) => {
        setBook(data);
        setEditForm({
          title: data.title,
          author: data.author,
          genre: data.genre,
          year: data.year,
          rating: data.rating,
          pages: data.pages,
          description: data.description,
        });
      })
      .catch(() => setNotFound(true));
  }, [id]);

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const updatedFields = {
      title: editForm.title.trim(),
      author: editForm.author.trim(),
      genre: editForm.genre.trim(),
      year: Number(editForm.year) || book.year,
      rating: Number(editForm.rating) || 0,
      pages: Number(editForm.pages) || 1,
      description: editForm.description.trim(),
    };

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFields),
      });
      if (res.ok) {
        const updatedBook = await res.json();
        setBook(updatedBook);
        setEditing(false);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAndBack = async () => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    navigate('/');
  };

  if (notFound) {
    return (
      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '24px', fontFamily: 'sans-serif' }}>
        <Link to="/">← Каталогқа қайту</Link>
        <h2>Кітап табылмады</h2>
      </div>
    );
  }

  if (!book || !editForm) return <p style={{ padding: '24px' }}>Жүктелуде...</p>;

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '24px', fontFamily: 'sans-serif' }}>
      <Link to="/">← Каталогқа қайту</Link>

      {!editing ? (
        <>
          <h1>{book.title}</h1>
          <p><strong>Авторы:</strong> {book.author}</p>
          <p><strong>Жанры:</strong> {book.genre}</p>
          <p><strong>Шыққан жылы:</strong> {book.year}</p>
          <p><strong>Бет саны:</strong> {book.pages}</p>
          <p><strong>Рейтингі:</strong> {book.rating}</p>
          <p>{book.description}</p>

          <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
            <button
              type="button"
              onClick={() => setEditing(true)}
              style={{
                background: '#1971c2',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                padding: '8px 14px',
                cursor: 'pointer',
              }}
            >
              Өңдеу
            </button>
            <button
              type="button"
              onClick={handleDeleteAndBack}
              style={{
                background: '#c92a2a',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                padding: '8px 14px',
                cursor: 'pointer',
              }}
            >
              Кітапты өшіру
            </button>
          </div>
        </>
      ) : (
        <form
          onSubmit={handleSaveEdit}
          style={{
            marginTop: '16px',
            border: '1px solid #555',
            borderRadius: '10px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <h2 style={{ margin: 0 }}>Кітап дерегін өзгерту</h2>
          <input
            type="text"
            name="title"
            value={editForm.title}
            onChange={handleEditChange}
            placeholder="Атауы"
            style={{ padding: '8px 10px' }}
          />
          <input
            type="text"
            name="author"
            value={editForm.author}
            onChange={handleEditChange}
            placeholder="Авторы"
            style={{ padding: '8px 10px' }}
          />
          <input
            type="text"
            name="genre"
            value={editForm.genre}
            onChange={handleEditChange}
            placeholder="Жанры"
            style={{ padding: '8px 10px' }}
          />
          <input
            type="number"
            name="year"
            value={editForm.year}
            onChange={handleEditChange}
            placeholder="Шыққан жылы"
            style={{ padding: '8px 10px' }}
          />
          <input
            type="number"
            step="0.1"
            min="0"
            max="5"
            name="rating"
            value={editForm.rating}
            onChange={handleEditChange}
            placeholder="Рейтингі"
            style={{ padding: '8px 10px' }}
          />
          <input
            type="number"
            min="1"
            name="pages"
            value={editForm.pages}
            onChange={handleEditChange}
            placeholder="Бет саны"
            style={{ padding: '8px 10px' }}
          />
          <textarea
            name="description"
            value={editForm.description}
            onChange={handleEditChange}
            rows={3}
            placeholder="Сипаттамасы"
            style={{ padding: '8px 10px' }}
          />
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="submit"
              disabled={saving}
              style={{
                background: '#2b8a3e',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                padding: '8px 14px',
                cursor: 'pointer',
              }}
            >
              {saving ? 'Сақталуда...' : 'Сақтау'}
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              style={{
                padding: '8px 14px',
                borderRadius: '6px',
                border: '1px solid #666',
                cursor: 'pointer',
              }}
            >
              Болдырмау
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Suspense fallback={<p className="status-message">Бет жүктелуде...</p>}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/books" element={<BooksPage />} />
              <Route path="/books/:id" element={<BookDetailsPage />} />
              <Route path="/favourites" element={<FavouritesPage />} />
              <Route path="/add" element={<AddBookPage />} />
              <Route path="/feedback" element={<FeedbackPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AppProvider>
  );
}