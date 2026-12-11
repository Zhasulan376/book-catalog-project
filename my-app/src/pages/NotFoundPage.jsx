import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <p>Бұл бет табылмады.</p>
      <Link className="btn btn--primary" to="/">Басты бетке оралу</Link>
    </section>
  );
}
