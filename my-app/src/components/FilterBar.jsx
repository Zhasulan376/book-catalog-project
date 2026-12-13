import { useApp } from '../context/AppContext';
import { useLanguageText } from '../i18n';

export function FilterBar({ search, genre, sort, genres, onSearch, onGenre, onSort }) {
  const { language } = useApp();
  const text = useLanguageText(language);
  return (
    <div className="filters-bar" role="search">
      <label className="filters-bar__search">
        <span className="visually-hidden">{text.search}</span>
        <input className="input" type="search" value={search} onChange={(event) => onSearch(event.target.value)} placeholder={text.search} />
      </label>
      <label>
        <span className="visually-hidden">{text.genreFilter}</span>
        <select className="select filters-bar__select" value={genre} onChange={(event) => onGenre(event.target.value)}>
          {genres.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      <label>
        <span className="visually-hidden">{text.sort}</span>
        <select className="select filters-bar__select" value={sort} onChange={(event) => onSort(event.target.value)}>
          <option value="title">{text.sortTitle}</option>
          <option value="year">{text.sortYear}</option>
          <option value="rating">{text.sortRating}</option>
        </select>
      </label>
    </div>
  );
}
