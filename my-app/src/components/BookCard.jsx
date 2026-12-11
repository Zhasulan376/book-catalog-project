import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const BookCard = memo(function BookCard({ book, onDelete }) {
  const { favourites, toggleFavourite } = useApp();
  const favourite = favourites.includes(book.id);

  return (
    <article className="book-card">
      <div>
        <h2 className="book-card__title">{book.title}</h2>
        <p className="book-card__meta"><strong>Авторы:</strong> {book.author}</p>
        <p className="book-card__meta"><strong>Жанры:</strong> {book.genre} ({book.year})</p>
        <p className="book-card__meta"><strong>Рейтинг:</strong> {book.rating} / 5</p>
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
