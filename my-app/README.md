# Кітап каталогы

Кітаптарды іздеуге, жанр және сорттау арқылы сүзуге, таңдаулыларға қосуға, жаңа кітап және кері байланыс формасын толтыруға арналған React SPA. Каталогта 100 кітап және Open Library деректері бар; 30 кітап static fallback ретінде сақталған, 70 кітап public API adapter арқылы динамикалық жүктеледі.

## Live demo

https://my-app-mu-brown-78.vercel.app

Production API: https://my-app-mu-brown-78.vercel.app/api/books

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
- **REST:** Vercel serverless `/api/books` endpoints арқылы GET, POST, PATCH және DELETE. Static catalog module live 500 runtime қатеін болдырмайды; local development-та json-server де қолжетімді.
- **Languages:** қазақша, ағылшынша және орысша интерфейс state арқылы ауысады.
- **Catalog:** 100 кітап, Open Library adapter және CSS cover fallback.
- **Accessibility:** semantic HTML, visible focus, keyboard controls және ARIA states.

## Тесттер

Жүйеде 8 Vitest/React Testing Library тесті бар:

- 3 unit test: filter, genre және sort utilities.
- 3 component test: EmptyState, ErrorState және FilterBar.
- 2 interaction test: іздеу жазу және кітап формасын жіберу.

Тексеру нәтижелері:

- `npm test`: 8/8 тест өтіп тұр.
- `npm run lint`: қатесіз.
- `npm run build`: production build сәтті.
- Lighthouse `/books`: Accessibility score **96/100**.
- Browser тексерісі: POST және DELETE операциялары жұмыс істеді; сынақ дерегі өшірілді.
- 360, 768 және 1280 px: көлденең overflow табылмады; 100 карточка көрсетілді.
- Тілдер: қазақша, ағылшынша және орысша; selector арқылы браузерде аударылған UI күйі өзгереді.
- Cover дерегі: ISBN cover URL және CSS cover fallback бар; Open Library дерегі динамикалық жүктеледі.
- `/definitely-missing`: 404 беті дұрыс ашылады.
- Routing cleanup соңында lint, build және 8/8 тест сәтті өтіп тұр.

Толық нәтижелер: `lighthouse-accessibility.json` және `lighthouse-accessibility.html`.

## Қолданылған технологиялар

- React 19
- React Router 7
- Vite 7.3.1
- json-server
- Vitest және React Testing Library
- ESLint

## Deployment

Production build:

```bash
npm run build
```

Vercel project `dist` outputDirectory ретінде build жасайды. SPA routes үшін `vercel.json` fallback орнатылған. Деректер production `/api/books` және `/api/books/:id` serverless endpoints арқылы өңделеді.

## Жұмыс авторы

Жоба бір студент: GitHub пайдаланушысы `Zhasulan376` тарапынан толық дайындалды. Барлық функционалдық талаптар, компонент құрылымы, API интеграциясы, тесттер және құжаттама осы автордың жауапкершілігінде.

### Feature branch жұмыс тәртібі

1. `main` branch қалпында жаңарту немесе feature branch жасау.
2. Өзгерісті бөлек feature branch-та жасау.
3. GitHub Desktop-та өзгерісті тексеріп, мағыналы commit summary жазу.
4. Branch-ты GitHub-қа Publish/Push жасау.
5. GitHub-та feature branch-тен `main` branch-қа Pull Request ашу.
6. Pull Request арқылы review жасап, merge ету.

## External acknowledgement

Жоба React/Vite және json-server құжаттамасының стандартты API/CLI үлгілерін қолданады.
