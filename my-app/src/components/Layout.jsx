import { NavLink, Outlet } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useLanguageText } from '../i18n';

export function Layout() {
  const { language, setLanguage, favourites } = useApp();
  const text = useLanguageText(language);

  return (
    <div className="app-shell">
      <header className="navbar">
        <NavLink className="navbar__brand" to="/">{text.brand}</NavLink>
        <nav className="navbar__links" aria-label="Негізгі навигация">
          <NavLink to="/">{text.home}</NavLink>
          <NavLink to="/books">{text.books}</NavLink>
          <NavLink to="/favourites">{text.favourites} ({favourites.length})</NavLink>
          <NavLink to="/add">{text.add}</NavLink>
          <NavLink to="/feedback">{text.feedback}</NavLink>
        </nav>
        <div className="navbar__controls">
          <select className="language-select" value={language} onChange={(event) => setLanguage(event.target.value)} aria-label="Тіл">
            <option value="kk">Қаз</option>
            <option value="en">EN</option>
            <option value="ru">RU</option>
          </select>
        </div>
      </header>
      <main className="container"><Outlet /></main>
    </div>
  );
}
