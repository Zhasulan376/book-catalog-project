import { useCallback, useMemo, useState } from 'react';
import { BookCard } from '../components/BookCard';
import { FilterBar } from '../components/FilterBar';
import { EmptyState, ErrorState, LoadingState } from '../components/StatusState';
import { useFetch } from '../hooks/useFetch';

export default function BooksPage() {
  const { data, setData, loading, error } = useFetch('http://localhost:3001/books');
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
    const response = await fetch(`http://localhost:3001/books/${id}`, { method: 'DELETE' });
    if (response.ok) setData((current) => current.filter((book) => book.id !== id));
  }, [setData]);

  return (
    <section>
      <h1 className="page-title">Барлық кітаптар</h1>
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
