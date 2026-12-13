import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { LoadingState, ErrorState, EmptyState } from '../components/StatusState';
import { API_URL } from '../config';

export default function HomePage() {
  const { data, loading, error } = useFetch(API_URL);

  return (
    <section className="home-page">
      <div className="home-hero">
        <div className="home-hero__copy">
          <p className="eyebrow">Кітапханалық каталог</p>
          <h1>Келесі сүйікті кітабыңды табыңыз</h1>
          <p>Жанрды таңдаңыз, кітап іздеңіз және өз таңдаулылар коллекцияңызды жинаңыз.</p>
          <div className="home-hero__actions">
            <Link className="btn btn--primary" to="/books">Каталогты қарау</Link>
            <Link className="btn btn--secondary" to="/add">Кітап қосу</Link>
          </div>
        </div>
        <div className="home-hero__books" aria-label="Таңдаулы кітабтар">
          <div className="hero-book hero-book--one" />
          <div className="hero-book hero-book--two" />
          <div className="hero-book hero-book--three" />
        </div>
      </div>
      {loading && <LoadingState />}
      {error && <ErrorState message={error} />}
      {!loading && !error && data.length === 0 && <EmptyState message="Әзірге каталог бос." />}
      {!loading && !error && data.length > 0 && (
        <div className="home-summary">
          <div><strong>{data.length}</strong><span>кітап каталогта</span></div>
          <div><strong>{new Set(data.map((book) => book.genre)).size}</strong><span>әртүрлі жанр</span></div>
          <Link className="btn btn--primary" to="/books">Каталогқа өту</Link>
        </div>
      )}
    </section>
  );
}
