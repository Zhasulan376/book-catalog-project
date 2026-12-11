# Кітап каталогы: Жоба есебі

## 1. Тақырып және мақсат
Жоба кітап каталогын іздеу, жанр бойынша сүзу, сорттау, қосу, өңдеу, өшіру және таңдаулыға сақтау үшін жасалған. Негізгі пайдаланушылар кітап атауын немесе авторын жылдам іздегісі келетін оқырмандар және каталогты өздері толтырғысы келетін қолданушылар.

## 2. Құрам және маршруттар
Қолданба 7 route қолданады: басты бет, каталог, details/:id, favourites, add, feedback және 404. UI layout, card, filter, form, status және compound details компоненттерімен құрастырылған.

`useState` іздеу, сорт, форма және экран күйін сақтайды. Context API theme, language және favourites сияқты бірнеше бетке ортақ деректерді ұсынады. json-server деректер жүктелуі үшін `useFetch` custom hookы қолданылады.

## 3. Қолданылған advanced және performance шешімдері
Compound component ретінде `DetailsLayout`, `DetailsLayout.Content` және `DetailsLayout.Actions` қолданылады. Performance үшін route lazy loading, `BookCard` үшін `React.memo`, filtered/sorted дерек үшін `useMemo`, өшіру callback үшін `useCallback` қолданылған.

## 4. Тесттеу және қолжетімділік
Жүйеде 8 Vitest/RTL тесті бар: 3 utility unit, 3 component және 2 user interaction. Жеке тесттер іздеу, сүзу, сорттау, state хабарлары және форма submit сценарийлерін тексереді.

UI-де semantic tags, label мәтіндері, visible focus, alert/status хабарлары және keyboard басқаруға қолжетімді кнопкалар қолданылған. Lighthouse және тек keyboard walkthrough өткізуге алдын ала тексеру нәтижелерін жариялау керек.

## 5. Техникалық шектеулер
Қолданба қазіргі уақытта localhost json-server қолдайды. Deployment кезінде API бөлек орналастырылып, `API_URL` production URL-ына ауыстырылуы тиіс. Фотосуреттер жоқ және кітаптарды кітапхана ішіне кішкентай дерек жиынының үлгісімен толтырады.
