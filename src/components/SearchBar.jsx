function SearchBar({ searchTerm, onSearch }) {
  return (
    <div className="search-bar">
      <label htmlFor="search">Search:</label>
      <input
        id="search"
        type="text"
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
        placeholder="Search icons..."
      />
    </div>
  )
}

export default SearchBar