function SearchForm({
  query,
  minWidth,
  onQueryChange,
  onMinWidthChange,
  onSubmit,
  isLoading,
}) {
  return (
    <form className="search-form" onSubmit={onSubmit}>
      <div className="field-group">
        <label htmlFor="query">Recherche par thème</label>
        <input
          id="query"
          name="query"
          type="text"
          value={query}
          onChange={onQueryChange}
          placeholder="Exemple : Nature, Cats, Ocean..."
        />
      </div>

      <div className="field-group">
        <label htmlFor="minWidth">Largeur minimale</label>
        <input
          id="minWidth"
          name="minWidth"
          type="number"
          min="0"
          step="1"
          value={minWidth}
          onChange={onMinWidthChange}
          placeholder="Exemple : 1200"
        />
      </div>

      <button type="submit" className="primary-button" disabled={isLoading}>
        {isLoading ? "Chargement..." : "Rechercher"}
      </button>
    </form>
  );
}

export default SearchForm;
