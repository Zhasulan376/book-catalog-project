import { useState } from 'react';

export default function FeedbackPage() {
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
      <h1 className="page-title">Кері байланыс</h1>
      <form className="panel feedback-form" onSubmit={handleSubmit}>
        {sent && <p className="success-message" role="status">Хабарлама жіберілді. Рахмет!</p>}
        <label><span>Аты-жөні *</span><input className="input" value={name} onChange={(event) => setName(event.target.value)} /></label>
        <label><span>Хабарлама *</span><textarea className="textarea" rows="5" value={message} onChange={(event) => setMessage(event.target.value)} /></label>
        <button className="btn btn--primary" type="submit" disabled={!valid}>Жіберу</button>
      </form>
    </section>
  );
}
