import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useLanguageText } from '../i18n';

export default function FeedbackPage() {
  const { language } = useApp();
  const text = useLanguageText(language);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const valid = name.trim().length >= 2 && message.trim().length >= 10;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!valid) return;
    setSent(true);
  };

  return (
    <section>
      <h1 className="page-title">{text.feedbackTitle}</h1>
      <form className="panel feedback-form" onSubmit={handleSubmit}>
        {sent && <p className="success-message" role="status">Хабарлама жіберілді. Рахмет!</p>}
        <label><span>{text.name} *</span><input className="input" value={name} onChange={(event) => setName(event.target.value)} /></label>
        <label><span>{text.message} *</span><textarea className="textarea" rows="5" value={message} onChange={(event) => setMessage(event.target.value)} /></label>
        <button className="btn btn--primary" type="submit" disabled={!valid}>{text.send}</button>
      </form>
    </section>
  );
}
