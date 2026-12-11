import { BookCard } from '../components/BookCard';
import { EmptyState, ErrorState, LoadingState } from '../components/StatusState';
import { useApp } from '../context/AppContext';
import { useFetch } from '../hooks/useFetch';
import { API_URL } from '../config';

export default function FavouritesPage() {
  const { favourites } = useApp();
  const { data, loading, error } = useFetch(API_URL);
  const favouriteBooks = data.filter((book) => favourites.includes(book.id));

  return (
    <section>
      <h1 className="page-title">Таңдаулы кітаптар</h1>
      {loading && <LoadingState />}
      {error && <ErrorState message={error} />}
      {!loading && !error && favouriteBooks.length === 0 && <EmptyState message="Таңдаулы кітап әлі жоқ." />}
      {!loading && !error && favouriteBooks.length > 0 && (
        <div className="books-grid">{favouriteBooks.map((book) => <BookCard key={book.id} book={book} />)}</div>
      )}
    </section>
  );
}
