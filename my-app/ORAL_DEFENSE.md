# Oral defense cheat sheet

## 5 минуттық презентация

1. Problem және target audience.
2. App routes және demo workflow.
3. Component architecture.
4. useState, Context және custom hook decisions.
5. REST API and CRUD demo.
6. Advanced pattern and performance optimizations.
7. Tests and Lighthouse.
8. Responsive and accessibility.
9. Deployment and limitations.
10. GitHub workflow және project conclusion.

## Негізгі сұраққа жауаптар

### useState мен Context айырмашылығы
`useState` local UI state: search, form, modal/edit mode. Context global state: theme, language and favourites because multiple pages require it.

### Custom hook
`useFetch` repeats loading, error and data lifecycle for Home, Books and Favourites. `useLocalStorage` persists favourites and preferences.

### Performance optimizations
1. `React.memo` prevents unchanged BookCard rerender.
2. `useMemo` caches filter/sort computation.
3. `useCallback` stabilizes delete callback.
4. `React.lazy` reduces initial route payload.

### Advanced pattern
`DetailsLayout` compound component groups details content and actions. It is reusable and keeps details page composition explicit.

### Testing
Three utility unit tests, three component tests and two interaction tests use Vitest and React Testing Library. Tests are behavior-oriented.

### REST API
Development uses json-server. Production uses Vercel serverless `/api/books` and `/api/books/:id` routes.

### Biggest limitation
Serverless in-memory persistence is suitable for demo, but durable database persistence requires PostgreSQL or another database for a real production deployment.

## 5 минуттық сөз
Бұл проект пайдаланушыға кітап каталогын іздеп, сүзіп және жаңадан енгізе алатын SPA көрсетеді. React Router арқылы жеті route жасалған. useState деректік және UI күйін сақтайды, Context API theme/language/favourites бөліседі. useFetch және useLocalStorage reusable hooks. REST CRUD json-server мен Vercel API арқылы орындалды. Performance үшін memo, memoized filtering/sorting, callback және lazy routes қолданылды. Compound pattern ретінде DetailsLayout қолданылды. 8 тест өтіп тұр және Lighthouse accessibility score 96/100. Барлық негізгі routes 360, 768 және 1280 px үшін көлденең scrollсыз тексерілді.
