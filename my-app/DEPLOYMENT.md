# Deployment нұсқауы

## Frontend deployment

1. Vercel немесе Netlify аккаунтына кіріңіз.
2. GitHub репозиторийін таңдаңыз: `Zhasulan376/book-catalog-project`.
3. Root directory: `my-app` немесе repository түбірі жобада project папка ретінде болса сол папка.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. SPA fallback режимін қолданатын `vercel.json` уже present.

## API deployment

localhost `json-server` public deployment-тың бөлігі ретінде жеткізілуі тиіс. Болашақ production API URL-ын `src/App.jsx` және барлық `useFetch`/book pages ішіндегі `http://localhost:3001` орнына бір `API_URL` мәніне жинастыру керек.

## Қажетті тексеру

Нақты live URL:

- Frontend: https://my-app-mu-brown-78.vercel.app
- API: https://my-app-mu-brown-78.vercel.app/api/books

- Deployment соңында барлық route-ты тікелей ашу.
- Details route refresh кезінде 404 болмасын.
- Add/Edit/Delete API production URL арқылы жұмыс істесін.
- README-ге live demo және API URL-ын жазу.
