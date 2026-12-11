import { useNavigate } from 'react-router-dom';
import { BookForm } from '../components/BookForm';
import { API_URL } from '../config';

export default function AddBookPage() {
  const navigate = useNavigate();

  const addBook = async (book) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book),
    });
    if (!response.ok) throw new Error('Кітапты сақтау кезінде қате шықты');
    await response.json();
  };

  return (
    <section>
      <h1 className="page-title">Жаңа кітап қосу</h1>
      <BookForm onSubmit={addBook} submitLabel="Кітапты каталогқа қосу" />
      <button className="btn btn--secondary" type="button" onClick={() => navigate('/books')}>Каталогқа қайту</button>
    </section>
  );
}
