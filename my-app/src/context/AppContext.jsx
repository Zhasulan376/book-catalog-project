import { createContext, useContext, useMemo, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [language, setLanguage] = useLocalStorage('book-language', 'kk');
  const [favourites, setFavourites] = useLocalStorage('book-favourites', []);

  const toggleFavourite = useCallback((id) => {
    setFavourites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }, [setFavourites]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    favourites,
    toggleFavourite,
  }), [language, favourites, toggleFavourite, setLanguage]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    return {
      language: 'kk',
      setLanguage: () => {},
      favourites: [],
      toggleFavourite: () => {},
    };
  }
  return context;
}
