import { useState, useRef, useEffect } from 'react'

function SetSelector({ collections, selectedSet, onSelectSet }) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const dropdownRef = useRef(null)
  const inputRef = useRef(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Filter collections based on search
  const filteredCollections = Object.entries(collections).filter(([prefix, info]) => {
    const searchLower = searchTerm.toLowerCase()
    return (
      prefix.toLowerCase().includes(searchLower) ||
      (info.name && info.name.toLowerCase().includes(searchLower)) ||
      (info.author && info.author.name && info.author.name.toLowerCase().includes(searchLower))
    )
  })

  // Get current selected set display name
  const selectedSetInfo = collections[selectedSet]
  const displayName = selectedSetInfo 
    ? `${selectedSetInfo.name || selectedSet} (${selectedSetInfo.total || 0} icons)`
    : 'Select an icon set...'

  const handleSelect = (prefix) => {
    onSelectSet(prefix)
    setIsOpen(false)
    setSearchTerm('')
  }

  const handleToggle = () => {
    setIsOpen(!isOpen)
    if (!isOpen) {
      // Focus the search input when opening
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }

  return (
    <div className="set-selector" ref={dropdownRef}>
      <label htmlFor="icon-set">Icon Set:</label>
      <div className="custom-select">
        <button
          type="button"
          className="select-button"
          onClick={handleToggle}
        >
          <span className="select-button-text">{displayName}</span>
          <span className={`select-arrow ${isOpen ? 'open' : ''}`}>▼</span>
        </button>

        {isOpen && (
          <div className="select-dropdown">
            <div className="select-search">
              <input
                ref={inputRef}
                type="text"
                placeholder="Search icon sets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onClick={(e) => e.stopPropagation()}
              />
            </div>
            <div className="select-options">
              {filteredCollections.length > 0 ? (
                filteredCollections.map(([prefix, info]) => (
                  <div
                    key={prefix}
                    className={`select-option ${selectedSet === prefix ? 'selected' : ''}`}
                    onClick={() => handleSelect(prefix)}
                  >
                    <div className="option-info">
                      <span className="option-name">{info.name || prefix}</span>
                      <span className="option-prefix">{prefix}</span>
                    </div>
                    <div className="option-meta">
                      <span className="option-count">{info.total || 0} icons</span>
                      {info.author && (
                        <span className="option-author">by {info.author.name}</span>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-results">No icon sets found</div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SetSelector