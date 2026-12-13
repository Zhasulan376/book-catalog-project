import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const BookCard = memo(function BookCard({ book, onDelete }) {
  const { favourites, toggleFavourite } = useApp();
  const favourite = favourites.includes(book.id);

  return (
    <article className="book-card">
      <div className="book-card__cover-wrap">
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
        <Link to={`/books/${book.id}`}>Толығырақ</Link>
        <button className={`btn ${favourite ? 'btn--secondary' : 'btn--primary'}`} type="button" onClick={() => toggleFavourite(book.id)} aria-pressed={favourite}>
          {favourite ? 'Таңдаулыдан алу' : 'Таңдаулыға қосу'}
        </button>
        {onDelete && <button className="btn btn--danger" type="button" onClick={() => onDelete(book.id)}>Өшіру</button>}
      </div>
    </article>
  );
});
