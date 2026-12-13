import { useCallback, useMemo, useState } from 'react';
import { BookCard } from '../components/BookCard';
import { FilterBar } from '../components/FilterBar';
import { EmptyState, ErrorState, LoadingState } from '../components/StatusState';
import { useFetch } from '../hooks/useFetch';
import { API_URL } from '../config';
import { useApp } from '../context/AppContext';
import { useLanguageText } from '../i18n';

export default function BooksPage() {
  const { language } = useApp();
  const text = useLanguageText(language);
  const { data, setData, loading, error } = useFetch(API_URL);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [sort, setSort] = useState('title');

  const genres = useMemo(() => ['All', ...new Set(data.map((book) => book.genre).filter(Boolean))], [data]);

  const visibleBooks = useMemo(() => {
    const query = search.toLowerCase();
    return data
      .filter((book) => (genre === 'All' || book.genre === genre)
        && (`${book.title} ${book.author}`.toLowerCase().includes(query)))
      .toSorted((left, right) => {
        if (sort === 'rating') return right.rating - left.rating;
        if (sort === 'year') return right.year - left.year;
        return left.title.localeCompare(right.title);
      });
  }, [data, search, genre, sort]);

  const handleDelete = useCallback(async (id) => {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (response.ok) setData((current) => current.filter((book) => book.id !== id));
  }, [setData]);

  return (
    <section>
      <h1 className="page-title">{text.allBooks}</h1>
      <FilterBar search={search} genre={genre} sort={sort} genres={genres} onSearch={setSearch} onGenre={setGenre} onSort={setSort} />
      {loading && <LoadingState />}
      {error && <ErrorState message={error} />}
      {!loading && !error && visibleBooks.length === 0 && <EmptyState message="Сүзгіге сәйкес кітап табылмады." />}
      {!loading && !error && visibleBooks.length > 0 && (
        <div className="books-grid">{visibleBooks.map((book) => <BookCard key={book.id} book={book} onDelete={handleDelete} />)}</div>
      )}
    </section>
  );
}
