import { useState, useCallback, useRef, useEffect } from 'react'

function GlobalSearch({ onSearch, isSearching, resultsCount }) {
  const [query, setQuery] = useState('')
  const debounceTimer = useRef(null)
  const inputRef = useRef(null)

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  // Debounced search
  const debouncedSearch = useCallback((value) => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current)
    }
    
    debounceTimer.current = setTimeout(() => {
      onSearch(value)
    }, 300)
  }, [onSearch])

  const handleChange = (e) => {
    const value = e.target.value
    setQuery(value)
    debouncedSearch(value)
  }

  const handleClear = () => {
    setQuery('')
    onSearch('')
    inputRef.current?.focus()
  }

  return (
    <div className="global-search">
      <div className="global-search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Search across ALL icon sets (min 2 characters)..."
          className="global-search-input"
        />
        {query && (
          <button onClick={handleClear} className="clear-button">
            ✕
          </button>
        )}
        {isSearching && (
          <div className="search-spinner"></div>
        )}
      </div>
      {query.length > 0 && query.length < 2 && (
        <div className="search-hint">Type at least 2 characters to search</div>
      )}
      {!isSearching && resultsCount > 0 && (
        <div className="search-results-count">
          Found {resultsCount} icon{resultsCount !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  )
}

export default GlobalSearch