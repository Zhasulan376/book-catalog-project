import { NavLink, Outlet } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export function Layout() {
  const { theme, setTheme, language, setLanguage, favourites } = useApp();

  return (
    <div className="app-shell" data-theme={theme}>
      <header className="navbar">
        <NavLink className="navbar__brand" to="/">Кітап каталогы</NavLink>
        <nav className="navbar__links" aria-label="Негізгі навигация">
          <NavLink to="/">Басты</NavLink>
          <NavLink to="/books">Барлық кітаптар</NavLink>
          <NavLink to="/favourites">Таңдаулылар ({favourites.length})</NavLink>
          <NavLink to="/add">Кітап қосу</NavLink>
          <NavLink to="/feedback">Кері байланыс</NavLink>
        </nav>
        <div className="navbar__controls">
          <button className="icon-button" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Тақырыпты ауыстыру">
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <select className="language-select" value={language} onChange={(event) => setLanguage(event.target.value)} aria-label="Тіл">
            <option value="kk">KZ</option>
            <option value="en">EN</option>
          </select>
        </div>
      </header>
      <main className="container"><Outlet /></main>
    </div>
  );
}
