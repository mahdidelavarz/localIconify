import { useState, useMemo } from 'react'

function ComponentPreview({ icon }) {
  const [copied, setCopied] = useState(false)

  const componentCode = useMemo(() => {
    return generateComponentCode(icon)
  }, [icon])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(componentCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="component-preview">
      <div className="preview-header">
        <h2>React Component</h2>
        <button onClick={handleCopy} className="copy-button">
          {copied ? '✓ Copied!' : '📋 Copy'}
        </button>
      </div>

      <div className="preview-icon">
        <div 
          dangerouslySetInnerHTML={{ 
            __html: renderIconSVG(icon.data)
          }} 
        />
      </div>

      <pre className="code-block">
        <code>{componentCode}</code>
      </pre>
    </div>
  )
}

function generateComponentCode(icon) {
  const componentName = iconNameToPascalCase(icon.name, icon.set)
  const { width = 24, height = 24, body } = icon.data

  // Convert body to JSX compatible format
  const jsxBody = convertToJSX(body)

  return `export function ${componentName}(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={${width}}
      height={${height}}
      viewBox="0 0 ${width} ${height}"
      {...props}
    >
      ${jsxBody}
    </svg>
  );
}`
}

function iconNameToPascalCase(name, set) {
  // Convert kebab-case or snake_case to PascalCase
  let pascal = name
    .split(/[-_]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('')
  
  // Add set prefix for uniqueness
  const setPrefix = set.charAt(0).toUpperCase() + set.slice(1)
  return setPrefix + pascal
}

function convertToJSX(body) {
  // Convert SVG attributes to JSX
  return body
    .replace(/fill-rule/g, 'fillRule')
    .replace(/stroke-width/g, 'strokeWidth')
    .replace(/stroke-linecap/g, 'strokeLinecap')
    .replace(/stroke-linejoin/g, 'strokeLinejoin')
    .replace(/clip-path/g, 'clipPath')
    .replace(/stroke-dasharray/g, 'strokeDasharray')
    .replace(/stroke-dashoffset/g, 'strokeDashoffset')
}

function renderIconSVG(data) {
  const { width = 24, height = 24, body } = data
  return `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 ${width} ${height}">${body}</svg>`
}

export default ComponentPreview