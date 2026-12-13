# Кітап каталогы: Жоба есебі

## 1. Тақырып және мақсат
Жоба кітап каталогын іздеу, жанр бойынша сүзу, сорттау, қосу, өңдеу, өшіру және таңдаулыға сақтау үшін жасалған. Каталогта 30 кітап және 18 жанр бар. Негізгі пайдаланушылар кітап атауын немесе авторын жылдам іздегісі келетін оқырмандар және каталогты өздері толтырғысы келетін қолданушылар.

## 2. Құрам және маршруттар
Қолданба 7 route қолданады: басты бет, каталог, details/:id, favourites, add, feedback және 404. UI layout, card, filter, form, status және compound details компоненттерімен құрастырылған.

`useState` іздеу, сорт, форма және экран күйін сақтайды. Context API language және favourites сияқты бірнеше бетке ортақ деректерді ұсынады. json-server деректер жүктелуі үшін `useFetch` custom hookы қолданылады. Interface қазақша, ағылшынша және орысша тілінде толық ауысады.

## 3. Қолданылған advanced және performance шешімдері
Compound component ретінде `DetailsLayout`, `DetailsLayout.Content` және `DetailsLayout.Actions` қолданылады. Performance үшін route lazy loading, `BookCard` үшін `React.memo`, filtered/sorted дерек үшін `useMemo`, өшіру callback үшін `useCallback` қолданылған. Ескі монолит компоненттер route-тан жойылып, тек routing shell қалдырылған.

## 4. Тесттеу және қолжетімділік
Жүйеде 8 Vitest/RTL тесті бар: 3 utility unit, 3 component және 2 user interaction. Жеке тесттер іздеу, сүзу, сорттау, state хабарлары және форма submit сценарийлерін тексереді.

UI-де ақ/қара негізгі палитра, бронза акцент, қасиетті CSS cover art, қазақ/ағылшын/орыс тілдері, semantic tags, label мәтіндері, visible focus, alert/status хабарлары және keyboard басқаруға қолжетімді кнопкалар қолданылған. Барлық 30 кітапқа cover URL және CSS fallback берілген. Lighthouse `/books` бетінде **96/100** accessibility score берді. 360, 768 және 1280 px еніне сыналғанда 30 карточка және 18 жанрмен көлденең overflow болмады. Browser walkthrough POST, DELETE, іздеу және 404 route сценарийлерін тексерді; сынақ кітабы кейін өшірілді.

## 5. Техникалық шектеулер
Жергілікті режимде localhost json-server қолданылады. Production режимде Vercel serverless `/api/books` endpoints static catalog module арқылы жұмыс істейді, сондықтан runtime filesystem/JSON parse қатесі болдырмайды. Кітап каталогында 100 кітап және Open Library public adapter дерегі бар.

Тікелей live deployment: https://my-app-mu-brown-78.vercel.app
