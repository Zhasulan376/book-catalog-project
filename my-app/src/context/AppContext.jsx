import { createContext, useContext, useMemo, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('book-theme', 'light');
  const [language, setLanguage] = useLocalStorage('book-language', 'kk');
  const [favourites, setFavourites] = useLocalStorage('book-favourites', []);

  const toggleFavourite = useCallback((id) => {
    setFavourites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }, [setFavourites]);

  const value = useMemo(() => ({
    theme,
    setTheme,
    language,
    setLanguage,
    favourites,
    toggleFavourite,
  }), [theme, language, favourites, toggleFavourite, setTheme, setLanguage]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside AppProvider');
  return context;
}
