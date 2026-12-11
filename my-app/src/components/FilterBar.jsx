export function FilterBar({ search, genre, sort, genres, onSearch, onGenre, onSort }) {
  return (
    <div className="filters-bar" role="search">
      <label className="filters-bar__search">
        <span className="visually-hidden">Кітаптарды іздеу</span>
        <input className="input" type="search" value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Атауы немесе авторы бойынша іздеу" />
      </label>
      <label>
        <span className="visually-hidden">Жанр бойынша сүзу</span>
        <select className="select filters-bar__select" value={genre} onChange={(event) => onGenre(event.target.value)}>
          {genres.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      <label>
        <span className="visually-hidden">Сорттау</span>
        <select className="select filters-bar__select" value={sort} onChange={(event) => onSort(event.target.value)}>
          <option value="title">Атауы бойынша</option>
          <option value="year">Жыл бойынша</option>
          <option value="rating">Рейтинг бойынша</option>
        </select>
      </label>
    </div>
  );
}
