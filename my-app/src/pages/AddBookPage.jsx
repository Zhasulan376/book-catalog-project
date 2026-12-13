import { useNavigate } from 'react-router-dom';
import { BookForm } from '../components/BookForm';
import { API_URL } from '../config';
import { useApp } from '../context/AppContext';
import { useLanguageText } from '../i18n';

export default function AddBookPage() {
  const navigate = useNavigate();
  const { language } = useApp();
  const text = useLanguageText(language);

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
      <h1 className="page-title">{text.addBook}</h1>
      <BookForm onSubmit={addBook} submitLabel={text.submit} />
      <button className="btn btn--secondary" type="button" onClick={() => navigate('/books')}>{text.backCatalog}</button>
    </section>
  );
}
