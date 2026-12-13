import { BookCard } from '../components/BookCard';
import { EmptyState, ErrorState, LoadingState } from '../components/StatusState';
import { useApp } from '../context/AppContext';
import { useFetch } from '../hooks/useFetch';
import { useLanguageText } from '../i18n';
import { API_URL } from '../config';

export default function FavouritesPage() {
  const { language, favourites } = useApp();
  const text = useLanguageText(language);
  const { data, loading, error } = useFetch(API_URL);
  const favouriteBooks = data.filter((book) => favourites.includes(book.id));

  return (
    <section>
      <h1 className="page-title">{text.favouritesTitle}</h1>
      {loading && <LoadingState />}
      {error && <ErrorState message={error} />}
      {!loading && !error && favouriteBooks.length === 0 && <EmptyState message={text.emptyFavourites} />}
      {!loading && !error && favouriteBooks.length > 0 && (
        <div className="books-grid">{favouriteBooks.map((book) => <BookCard key={book.id} book={book} />)}</div>
      )}
    </section>
  );
}
