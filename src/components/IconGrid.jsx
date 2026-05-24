import { useMemo } from 'react'

function IconGrid({ icons, selectedSet, onSelectIcon, showSetName = false }) {
  if (icons.length === 0) {
    return <div className="no-results">No icons found</div>
  }

  return (
    <div className="icon-grid">
      {icons.map((item) => {
        // Handle both local [name, data] and global [name, data, set, setName] formats
        const [name, data, set, setName] = item
        const iconSet = set || selectedSet
        const iconSetName = setName || ''
        
        return (
          <IconCard
            key={`${iconSet}-${name}`}
            name={name}
            data={data}
            set={iconSet}
            setName={iconSetName}
            onClick={() => onSelectIcon(name, data, iconSet)}
            showSetName={showSetName}
          />
        )
      })}
    </div>
  )
}

function IconCard({ name, data, set, setName, onClick, showSetName }) {
  // Render SVG from icon data
  const svgContent = useMemo(() => {
    if (!data.body) return ''
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 ${data.width || 24} ${data.height || 24}">${data.body}</svg>`
  }, [data])

  return (
    <div className="icon-card" onClick={onClick} title={`${name} (${set})`}>
      <div 
        className="icon-preview"
        dangerouslySetInnerHTML={{ __html: svgContent }}
      />
      <div className="icon-name">{name}</div>
      {showSetName && setName && (
        <div className="icon-set-badge">{setName}</div>
      )}
      {showSetName && !setName && set && (
        <div className="icon-set-badge">{set}</div>
      )}
    </div>
  )
}

export default IconGrid