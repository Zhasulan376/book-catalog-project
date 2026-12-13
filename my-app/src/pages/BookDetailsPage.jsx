import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { DetailsLayout } from '../components/DetailsLayout';
import { BookForm } from '../components/BookForm';
import { EmptyState, ErrorState, LoadingState } from '../components/StatusState';
import { useFetch } from '../hooks/useFetch';
import { API_URL } from '../config';
import { useApp } from '../context/AppContext';
import { useLanguageText } from '../i18n';

export default function BookDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language } = useApp();
  const text = useLanguageText(language);
  const [editing, setEditing] = useState(false);
  const { data: book, setData, loading, error } = useFetch(`${API_URL}/${id}`);

  const updateBook = async (values) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
    if (!response.ok) throw new Error('Өзгерісті сақтау мүмкін болмады');
    const updated = await response.json();
    setData(updated);
    setEditing(false);
  };

  const deleteBook = async () => {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (response.ok) navigate('/books');
  };

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;
  if (!book?.id) return <EmptyState message="Кітап табылмады." />;

  return (
    <section>
      <Link className="back-link" to="/books">← {text.backBooks}</Link>
      <DetailsLayout>
        <DetailsLayout.Content>
          {!editing ? (
            <>
              <h1 className="page-title">{book.title}</h1>
              <p><strong>Авторы:</strong> {book.author}</p>
              <p><strong>Жанры:</strong> {book.genre}</p>
              <p><strong>Шыққан жылы:</strong> {book.year}</p>
              <p><strong>Бет саны:</strong> {book.pages}</p>
              <p><strong>Рейтинг:</strong> {book.rating} / 5</p>
              <p>{book.description || 'Сипаттама көрсетілмеген.'}</p>
            </>
          ) : (
            <BookForm initialValues={book} submitLabel="Өзгерісті сақтау" onSubmit={updateBook} />
          )}
        </DetailsLayout.Content>
        <DetailsLayout.Actions>
          {!editing && <button className="btn btn--primary" type="button" onClick={() => setEditing(true)}>{text.edit}</button>}
          {editing && <button className="btn btn--secondary" type="button" onClick={() => setEditing(false)}>{text.cancel}</button>}
          <button className="btn btn--danger" type="button" onClick={deleteBook}>{text.deleteBook}</button>
        </DetailsLayout.Actions>
      </DetailsLayout>
    </section>
  );
}
