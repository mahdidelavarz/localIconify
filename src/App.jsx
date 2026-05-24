import { useState, useEffect, useCallback } from 'react'
import IconGrid from './components/IconGrid'
import SearchBar from './components/SearchBar'
import SetSelector from './components/SetSelector'
import ComponentPreview from './components/ComponentPreview'
import GlobalSearch from './components/GlobalSearch'
import './App.css'

function App() {
  const [collections, setCollections] = useState({})
  const [selectedSet, setSelectedSet] = useState('solar')
  const [icons, setIcons] = useState({})
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredIcons, setFilteredIcons] = useState([])
  const [selectedIcon, setSelectedIcon] = useState(null)
  const [loading, setLoading] = useState(false)
  const [searchMode, setSearchMode] = useState('local') // 'local' or 'global'
  const [globalResults, setGlobalResults] = useState([])
  const [globalSearching, setGlobalSearching] = useState(false)

  // Load collections list
  useEffect(() => {
    fetch('/icon-sets/collections.json')
      .then(res => res.json())
      .then(data => setCollections(data))
      .catch(err => console.error('Failed to load collections:', err))
  }, [])

  // Load icons for selected set (only in local mode)
  useEffect(() => {
    if (!selectedSet || searchMode !== 'local') return
    
    setLoading(true)
    fetch(`/icon-sets/json/${selectedSet}.json`)
      .then(res => res.json())
      .then(data => {
        setIcons(data.icons || {})
        setLoading(false)
      })
      .catch(err => {
        console.error(`Failed to load ${selectedSet}:`, err)
        setLoading(false)
        setIcons({})
      })
  }, [selectedSet, searchMode])

  // Filter icons based on search (local mode)
  useEffect(() => {
    if (searchMode !== 'local') return
    
    const filtered = Object.entries(icons)
      .filter(([name]) => 
        name.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .slice(0, 200) // Limit to 200 for performance
    setFilteredIcons(filtered)
  }, [icons, searchTerm, searchMode])

  const handleIconSelect = useCallback((iconName, iconData, iconSet) => {
    setSelectedIcon({ 
      name: iconName, 
      data: iconData, 
      set: iconSet || selectedSet 
    })
  }, [selectedSet])

  const handleGlobalSearch = useCallback(async (query) => {
    if (!query || query.length < 2) {
      setGlobalResults([])
      setGlobalSearching(false)
      return
    }

    setGlobalSearching(true)
    const results = []
    const searchLower = query.toLowerCase()
    
    // Search through all available collections
    // Limit to first 10 sets for performance
    const sets = Object.keys(collections).slice(0, 50)
    
    for (const setPrefix of sets) {
      try {
        const response = await fetch(`/icon-sets/json/${setPrefix}.json`)
        const data = await response.json()
        
        if (data.icons) {
          Object.entries(data.icons).forEach(([iconName, iconData]) => {
            if (iconName.toLowerCase().includes(searchLower)) {
              results.push({
                name: iconName,
                data: iconData,
                set: setPrefix,
                setName: collections[setPrefix]?.name || setPrefix
              })
            }
          })
        }
      } catch (err) {
        // Skip sets that aren't available locally
        console.log(`Skipping ${setPrefix}: not available locally`)
      }
      
      // Limit results for performance
      if (results.length >= 100) break
    }
    
    setGlobalResults(results.slice(0, 100))
    setGlobalSearching(false)
  }, [collections])

  const handleSetSelect = (setPrefix) => {
    setSelectedSet(setPrefix)
    setSearchMode('local')
    setGlobalResults([])
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Iconify Browser</h1>
        <p>Browse, search, and generate React components from Iconify icons</p>
      </header>

      <div className="search-modes">
        <button 
          className={`mode-button ${searchMode === 'local' ? 'active' : ''}`}
          onClick={() => setSearchMode('local')}
        >
          📚 Browse Sets
        </button>
        <button 
          className={`mode-button ${searchMode === 'global' ? 'active' : ''}`}
          onClick={() => setSearchMode('global')}
        >
          🌍 Global Search
        </button>
      </div>

      {searchMode === 'local' ? (
        <div className="controls">
          <SetSelector 
            collections={collections}
            selectedSet={selectedSet}
            onSelectSet={handleSetSelect}
          />
          <SearchBar 
            searchTerm={searchTerm}
            onSearch={setSearchTerm}
            placeholder="Search in selected set..."
          />
        </div>
      ) : (
        <div className="controls">
          <GlobalSearch 
            onSearch={handleGlobalSearch}
            isSearching={globalSearching}
            resultsCount={globalResults.length}
          />
        </div>
      )}

      <div className="main-content">
        <div className="icon-browser">
          {searchMode === 'global' && globalSearching ? (
            <div className="loading">
              <div className="loading-spinner"></div>
              <p>Searching across all icon sets...</p>
            </div>
          ) : loading ? (
            <div className="loading">Loading icons...</div>
          ) : searchMode === 'global' ? (
            <IconGrid 
              icons={globalResults.map(r => [r.name, r.data, r.set, r.setName])}
              selectedSet={null}
              onSelectIcon={(name, data, set) => handleIconSelect(name, data, set)}
              showSetName={true}
            />
          ) : (
            <IconGrid 
              icons={filteredIcons}
              selectedSet={selectedSet}
              onSelectIcon={(name, data) => handleIconSelect(name, data, selectedSet)}
              showSetName={false}
            />
          )}
        </div>

        {selectedIcon && (
          <ComponentPreview 
            icon={selectedIcon}
          />
        )}
      </div>
    </div>
  )
}

export default App