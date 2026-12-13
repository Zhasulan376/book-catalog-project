import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { LoadingState, ErrorState, EmptyState } from '../components/StatusState';
import { API_URL } from '../config';
import { useApp } from '../context/AppContext';
import { useLanguageText } from '../i18n';

export default function HomePage() {
  const { data, loading, error } = useFetch(API_URL);
  const { language } = useApp();
  const text = useLanguageText(language);

  return (
    <section className="home-page">
      <div className="home-hero">
        <div className="home-hero__copy">
          <p className="eyebrow">{text.heroEyebrow}</p>
          <h1>{text.heroTitle}</h1>
          <p>{text.heroLead}</p>
          <div className="home-hero__actions">
            <Link className="btn btn--primary" to="/books">{text.viewCatalog}</Link>
            <Link className="btn btn--secondary" to="/add">{text.add}</Link>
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
          <div><strong>{data.length}</strong><span>{text.catalogCount}</span></div>
          <div><strong>{new Set(data.map((book) => book.genre)).size}</strong><span>{text.genreCount}</span></div>
          <Link className="btn btn--primary" to="/books">{text.goCatalog}</Link>
        </div>
      )}
    </section>
  );
}
