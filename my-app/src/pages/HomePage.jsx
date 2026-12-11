import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { LoadingState, ErrorState, EmptyState } from '../components/StatusState';
import { API_URL } from '../config';

export default function HomePage() {
  const { data, loading, error } = useFetch(API_URL);

  return (
    <section>
      <p className="eyebrow">Кітапханалық каталог</p>
      <h1 className="page-title">Сүйікті кітабыңды табыңыз</h1>
      <p className="lead">Кітаптарды іздеңіз, жанр бойынша сүзіңіз және ерекше жазбаларды таңдаулыларға сақтаңыз.</p>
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
