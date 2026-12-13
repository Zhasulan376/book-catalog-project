export const translations = {
  kk: {
    brand: 'Кітап каталогы', home: 'Басты', books: 'Барлық кітаптар', favourites: 'Таңдаулылар', add: 'Кітап қосу', feedback: 'Кері байланыс',
    heroEyebrow: 'Кітапханалық каталог', heroTitle: 'Келесі сүйікті кітабыңды табыңыз', heroLead: 'Жанрды таңдаңыз, кітап іздеңіз және өз таңдаулылар коллекцияңызды жинаңыз.',
    viewCatalog: 'Каталогты қарау', featured: 'Таңдаулы кітаптар', catalogCount: 'кітап каталогта', genreCount: 'әртүрлі жанр', goCatalog: 'Каталогқа өту',
    allBooks: 'Барлық кітаптар', search: 'Кітаптарды іздеу', genreFilter: 'Жанр бойынша сүзу', sort: 'Сорттау', sortTitle: 'Атауы бойынша', sortYear: 'Жыл бойынша', sortRating: 'Рейтинг бойынша',
    addFavourite: 'Таңдаулыға қосу', removeFavourite: 'Таңдаулыдан алу', details: 'Толығырақ', delete: 'Өшіру', author: 'Авторы',
    favouritesTitle: 'Таңдаулы кітаптар', emptyFavourites: 'Таңдаулы кітап әлі жоқ.', noMatches: 'Сүзгіге сәйкес кітап табылмады.', loading: 'Жүктелуде...',
    addBook: 'Жаңа кітап қосу', backCatalog: 'Каталогқа қайту', feedbackTitle: 'Кері байланыс', name: 'Аты-жөні', message: 'Хабарлама', send: 'Жіберу', success: 'Әрекет сәтті орындалды.',
    titleRequired: 'Кітап атауы', authorRequired: 'Авторы', genreRequired: 'Жанры', year: 'Шыққан жылы', rating: 'Рейтинг 0–5', pages: 'Бет саны', description: 'Сипаттамасы', submit: 'Кітапты каталогқа қосу', saving: 'Сақталуда...',
    edit: 'Өңдеу', save: 'Өзгерісті сақтау', cancel: 'Өзгерісті болдырмау', deleteBook: 'Кітапты өшіру', notFound: 'Кітап табылмады.', backBooks: 'Барлық кітаптарға',
  },
  en: {
    brand: 'Book Catalog', home: 'Home', books: 'All books', favourites: 'Favourites', add: 'Add book', feedback: 'Feedback',
    heroEyebrow: 'Library catalog', heroTitle: 'Find your next favourite book', heroLead: 'Choose a genre, search for books and build your personal collection.',
    viewCatalog: 'Browse catalog', featured: 'Featured books', catalogCount: 'books in catalog', genreCount: 'genres', goCatalog: 'Go to catalog',
    allBooks: 'All books', search: 'Search by title or author', genreFilter: 'Filter by genre', sort: 'Sort', sortTitle: 'By title', sortYear: 'By year', sortRating: 'By rating',
    addFavourite: 'Add to favourites', removeFavourite: 'Remove from favourites', details: 'View details', delete: 'Delete', author: 'Author',
    favouritesTitle: 'Favourite books', emptyFavourites: 'No favourite books yet.', noMatches: 'No books match these filters.', loading: 'Loading...',
    addBook: 'Add a new book', backCatalog: 'Back to catalog', feedbackTitle: 'Feedback', name: 'Name', message: 'Message', send: 'Send', success: 'Action completed successfully.',
    titleRequired: 'Book title', authorRequired: 'Author', genreRequired: 'Genre', year: 'Publication year', rating: 'Rating 0–5', pages: 'Pages', description: 'Description', submit: 'Add book to catalog', saving: 'Saving...',
    edit: 'Edit', save: 'Save changes', cancel: 'Cancel changes', deleteBook: 'Delete book', notFound: 'Book not found.', backBooks: 'Back to all books',
  },
  ru: {
    brand: 'Каталог книг', home: 'Главная', books: 'Все книги', favourites: 'Избранное', add: 'Добавить книгу', feedback: 'Обратная связь',
    heroEyebrow: 'Библиотечный каталог', heroTitle: 'Найдите свою следующую любимую книгу', heroLead: 'Выбирайте жанр, ищите книги и создавайте личную коллекцию.',
    viewCatalog: 'Смотреть каталог', featured: 'Рекомендуемые книги', catalogCount: 'книг в каталоге', genreCount: 'жанров', goCatalog: 'Перейти в каталог',
    allBooks: 'Все книги', search: 'Поиск по названию или автору', genreFilter: 'Фильтр по жанру', sort: 'Сортировка', sortTitle: 'По названию', sortYear: 'По году', sortRating: 'По рейтингу',
    addFavourite: 'В избранное', removeFavourite: 'Удалить из избранного', details: 'Подробнее', delete: 'Удалить', author: 'Автор',
    favouritesTitle: 'Избранные книги', emptyFavourites: 'Избранных книг пока нет.', noMatches: 'Нет книг по выбранным фильтрам.', loading: 'Загрузка...',
    addBook: 'Добавить новую книгу', backCatalog: 'Вернуться в каталог', feedbackTitle: 'Обратная связь', name: 'Имя', message: 'Сообщение', send: 'Отправить', success: 'Действие выполнено успешно.',
    titleRequired: 'Название книги', authorRequired: 'Автор', genreRequired: 'Жанр', year: 'Год издания', rating: 'Рейтинг 0–5', pages: 'Количество страниц', description: 'Описание', submit: 'Добавить в каталог', saving: 'Сохранение...',
    edit: 'Редактировать', save: 'Сохранить изменения', cancel: 'Отменить изменения', deleteBook: 'Удалить книгу', notFound: 'Книга не найдена.', backBooks: 'Назад ко всем книгам',
  },
};

export function useLanguageText(language) {
  return translations[language] || translations.kk;
}
