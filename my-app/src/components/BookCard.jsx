import { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useLanguageText } from '../i18n';

export const BookCard = memo(function BookCard({ book, onDelete }) {
  const { language, favourites, toggleFavourite } = useApp();
  const text = useLanguageText(language);
  const favourite = favourites.includes(book.id);
  const [coverLoaded, setCoverLoaded] = useState(false);

  return (
    <article className="book-card">
      <div className="book-card__cover-wrap">
        {book.cover && (
          <img
            className={`book-card__cover book-card__cover-image${coverLoaded ? ' is-loaded' : ''}`}
            src={book.cover}
            alt={`${book.title} кітабының мұқабасы`}
            loading="lazy"
            onLoad={() => setCoverLoaded(true)}
            onError={() => setCoverLoaded(false)}
          />
        )}
        <div
          className="book-card__cover book-card__cover-art"
          style={{ '--cover-color': book.coverColor || '#111827' }}
          role="img"
          aria-label={`${book.title} кітабының мұқабасы`}
        >
          <span className="book-card__cover-year">{book.year}</span>
          <strong>{book.title}</strong>
          <small>{book.author}</small>
        </div>
        <span className="book-card__genre">{book.genre}</span>
      </div>
      <div className="book-card__body">
        <h2 className="book-card__title">{book.title}</h2>
        <p className="book-card__meta">{book.author}</p>
        <div className="book-card__rating"><span aria-hidden="true">★</span> {book.rating} <small>/ 5</small></div>
      </div>
      <div className="book-card__actions">
        <Link to={`/books/${book.id}`}>{text.details}</Link>
        <button className={`btn ${favourite ? 'btn--secondary' : 'btn--primary'}`} type="button" onClick={() => toggleFavourite(book.id)} aria-pressed={favourite}>
          {favourite ? text.removeFavourite : text.addFavourite}
        </button>
        {onDelete && <button className="btn btn--danger" type="button" onClick={() => onDelete(book.id)}>{text.delete}</button>}
      </div>
    </article>
  );
});
