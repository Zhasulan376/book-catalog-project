import pptxgen from 'pptxgenjs';

const pptx = new pptxgen();
pptx.layout = 'LAYOUT_WIDE';
pptx.author = 'Zhasulan376';
pptx.subject = 'Book Catalog Final Project';
pptx.title = 'Book Catalog Presentation';

const slides = [
  ['Кітап каталогы', 'SFT6311 Front-end Development\nZhasulan376 | 2026'],
  ['Мәселе және шешім', 'Оқырманға каталогты іздеу, сүзу және басқару үшін бір SPA қажет.\nКітаптар json-server REST API арқылы жүктеледі және сақталады.'],
  ['Негізгі сценарийлер', '• 30 кітап және 18 жанр\n• Іздеу және жанр сүзгісі\n• Сорттау және рейтинг\n• Қосу, өңдеу, өшіру және таңдаулылар\n• Қазақша / ағылшынша / орысша интерфейс'],
  ['Маршруттар және навигация', '7 route: /, /books, /books/:id, /favourites, /add, /feedback және 404.\nReact Router арқылы client-side navigation.'],
  ['Компонент және state архитектурасы', 'useState — іздеу/форма\nContext API — theme/language/favourites\nuseFetch — loading/error/data\nuseLocalStorage — persist'],
  ['Advanced және performance', 'Compound DetailsLayout\nReact.memo\nuseMemo және useCallback\nReact.lazy route loading'],
  ['API және CRUD', 'Production: static serverless catalog API.\nLocal: json-server арқылы GET/POST/PATCH/DELETE.\nLoading, error және empty states.\nBrowser interaction тексерісі POST/DELETE сценарийлерін растайды.'],
  ['Тест және қолжетімділік', '8/8 Vitest тест\nESLint — қатесіз\nProduction build — сәтті\nLighthouse Accessibility — 96/100'],
  ['Responsive тексеріс', '360 px — overflow жоқ\n768 px — overflow жоқ\n1280 px — overflow жоқ\nMobikile және desktop layout ready'],
  ['Қорытынды және demo', 'Жоба негізгі талаптармен жұмыс істейді.\nGitHub: Zhasulan376/book-catalog-project\nDeployment және live API соңғы жариялау кезеңінде.'],
];

for (let i = 0; i < slides.length; i++) {
  const slide = pptx.addSlide();
  slide.background = { color: i === 0 ? '0F172A' : 'F8FAFC' };
  slide.addText(slides[i][0], { x: 0.7, y: 0.55, w: 11.8, h: 0.7, fontFace: 'Arial', fontSize: 28, bold: true, color: i === 0 ? 'FFFFFF' : '0369A1' });
  slide.addText(slides[i][1], { x: 0.9, y: 1.7, w: 11.4, h: 4.7, fontFace: 'Arial', fontSize: 20, color: i === 0 ? 'CBD5E1' : '172033', breakLine: false, margin: 0.15 });
  slide.addText(String(i + 1), { x: 12.1, y: 6.8, w: 0.5, h: 0.3, fontSize: 10, color: '64748B', align: 'right' });
}

await pptx.writeFile({ fileName: 'Book-Catalog-Presentation.pptx' });
