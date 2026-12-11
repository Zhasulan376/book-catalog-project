# Кітап каталогы

Кітаптарды іздеуге, жанр және сорттау арқылы сүзуге, таңдаулыларға қосуға, жаңа кітап және кері байланыс формасын толтыруға арналған React SPA.

## Орнату

```bash
npm install
npm start
```

Браузер: `http://127.0.0.1:5173`  
JSON API: `http://localhost:3001/books`

Қажет болса бөлек терминалдарда:

```bash
npm run server
npm run dev
```

## Тексерулер

```bash
npm test
npm run lint
npm run build
```

## Маршруттар

| Route | Мақсаты |
|---|---|
| `/` | Басты бет және каталог статистикасы |
| `/books` | Іздеу, жанр сүзгісі, сорттау және өшіру |
| `/books/:id` | Кітап деректері, өңдеу және өшіру |
| `/favourites` | Context API арқылы сақталған таңдаулылар |
| `/add` | Құрамы валидтелетін жаңа кітап формасы |
| `/feedback` | Қолданушы кері байланыс формасы |
| `*` | 404 беті |

## Архитектура

- `src/components`: reusable layout, card, filter, form, status және compound detail components.
- `src/pages`: route pages.
- `src/context`: theme, language және favourites үшін Context API.
- `src/hooks/useFetch.js`: loading/error/empty деректерді екіден көп беттен жүктейтін custom hook.
- `src/hooks/useLocalStorage.js`: қалауларды browser storage-та сақтау.
- `src/utils/books.js`: іздеу, сорттау және жанр функциялары.

## Техникалық шешімдер

- **State:** деректік форма және іздеу үшін `useState`; theme/language/favourites үшін Context API.
- **Advanced pattern:** `DetailsLayout` compound component pattern.
- **Performance:** `React.memo`, `useMemo`, `useCallback` және route/component lazy loading.
- **REST:** json-server арқылы GET, POST, PATCH және DELETE.
- **Accessibility:** semantic HTML, visible focus, keyboard controls және ARIA states.

## Тесттер

Жүйеде 8 Vitest/React Testing Library тесті бар:

- 3 unit test: filter, genre және sort utilities.
- 3 component test: EmptyState, ErrorState және FilterBar.
- 2 interaction test: іздеу жазу және кітап формасын жіберу.

## Қолданылған технологиялар

- React 19
- React Router 7
- Vite 8
- json-server
- Vitest және React Testing Library
- ESLint

## Deployment

Production build:

```bash
npm run build
```

`dist/` папкасын Netlify/Vercel/GitHub Pages-ке орналастыруға болады. SPA routes үшін fallback жеткізу керек. JSON API-ны бөлек host/serveless-пен орналастырып, `API_URL` мәнін production URL-ға ауыстыру қажет.

## Жұмыс бөлісу

Екі студент жұмыс істейді деп болжалған: біреуі каталог/API/routing бөлігін, екіншісі Context/forms/testing/accessibility бөлігін жауапкершілікке алады. Қорытынды README-де нақты Git identity және commit жинақтарына сәйкес жандарды толтырып қою керек.

## External acknowledgement

Жоба React/Vite және json-server құжаттамасының стандартты API/CLI үлгілерін қолданады.
