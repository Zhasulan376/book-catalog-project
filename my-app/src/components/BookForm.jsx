import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useLanguageText } from '../i18n';

const initialForm = {
  title: '', author: '', genre: '', year: new Date().getFullYear(), rating: 4.5, pages: 250, description: '',
};

export function BookForm({ onSubmit, submitLabel, initialValues = initialForm }) {
  const { language } = useApp();
  const text = useLanguageText(language);
  submitLabel ||= text.add;
  const [form, setForm] = useState(initialValues);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const valid = form.title.trim() && form.author.trim() && form.genre.trim() && Number(form.pages) > 0;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!valid) {
      setError('Атауы, авторы, жанры және бет саны міндетті.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      await onSubmit({
        ...form,
        title: form.title.trim(),
        author: form.author.trim(),
        genre: form.genre.trim(),
        year: Number(form.year),
        rating: Number(form.rating),
        pages: Number(form.pages),
        description: form.description.trim(),
      });
      setSubmitted(true);
      setForm(initialForm);
    } catch (submitError) {
      setError(submitError.message || 'Деректі сақтау мүмкін болмады');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="panel book-form" onSubmit={handleSubmit} noValidate>
      {submitted && <p className="success-message" role="status">{text.success}</p>}
      {error && <p className="field-error" role="alert">{error}</p>}
      <div className="book-form__grid">
        <label><span>{text.titleRequired} *</span><input className="input" name="title" value={form.title} onChange={handleChange} /></label>
        <label><span>{text.authorRequired} *</span><input className="input" name="author" value={form.author} onChange={handleChange} /></label>
        <label><span>{text.genreRequired} *</span><input className="input" name="genre" value={form.genre} onChange={handleChange} /></label>
        <label><span>{text.year}</span><input className="input" type="number" name="year" value={form.year} onChange={handleChange} /></label>
        <label><span>{text.rating}</span><input className="input" type="number" min="0" max="5" step="0.1" name="rating" value={form.rating} onChange={handleChange} /></label>
        <label><span>{text.pages} *</span><input className="input" type="number" min="1" name="pages" value={form.pages} onChange={handleChange} /></label>
        <label className="book-form__full"><span>{text.description}</span><textarea className="textarea" name="description" rows="4" value={form.description} onChange={handleChange} /></label>
      </div>
      <button className="btn btn--primary book-form__submit" type="submit" disabled={!valid || submitting}>{submitting ? text.saving : submitLabel}</button>
    </form>
  );
}
