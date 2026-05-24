# 🎨 Iconify Icon Browser & Component Generator

A powerful React application for browsing, searching, and generating React components from the entire [Iconify](https://iconify.design/) icon library (200,000+ icons). Search across all icon sets, preview icons, and instantly generate ready-to-use React components with a single click.

![Iconify Browser Demo](screenshot.png)

## ✨ Features

### 🔍 Dual Search Modes
- **📚 Browse Mode**: Explore icons within a specific icon set with a searchable dropdown
- **🌍 Global Search**: Search across ALL available icon sets simultaneously to find the perfect icon
- **Real-time filtering**: Instant results as you type
- **Debounced search**: Optimized performance for smooth searching

### 🎯 Component Generation
- **One-click copy**: Generate and copy React components instantly
- **TypeScript ready**: Generated components include TypeScript props typing
- **SVG to JSX conversion**: Automatically converts SVG attributes to JSX-compatible format
- **Proper naming**: Auto-generates PascalCase component names with icon set prefix
- **Exact format**: Generates components matching modern React patterns with SVG spread props

### 📦 Icon Management
- **200,000+ icons**: Access to the complete Iconify open-source collection
- **Local data**: All icon data stored locally for instant loading
- **SVG preview**: Live preview of each icon before copying
- **Set information**: View icon count, author, and set details
- **Responsive design**: Works perfectly on desktop and mobile devices

## 🚀 Quick Start

### Prerequisites
- Node.js 16.x or higher
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/mahdidelavarz/iconify-browser.git
cd iconify-browser
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 📚 How to Use

### Browsing Icons by Set
1. Click the **📚 Browse Sets** mode button
2. Use the **searchable dropdown** to find and select an icon set
   - Search by set name, prefix, or author
3. Browse or search within the selected set
4. Click any icon to generate its React component

### Global Search
1. Click the **🌍 Global Search** mode button
2. Type at least 2 characters to search across all icon sets
3. Results show icons from all available sets with their source
4. Click any icon to generate its React component

### Copying Components
1. Click any icon to see its preview in the right panel
2. Review the generated React component code
3. Click **📋 Copy** to copy the component to your clipboard
4. Paste directly into your React project

### Generated Component Format
```tsx
export function SolarBellBroken(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      viewBox="0 0 24 24"
      {...props}
    >
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth={1.5}
        d="M9.107 2.674A6.5 6.5 0 0 1 12 2c3.727..."
      />
    </svg>
  );
}
```

## 📁 Project Structure

```
iconify-browser/
├── public/
│   └── icon-sets/
│       ├── collections.json    # List of all available icon sets
│       └── json/               # Individual icon set JSON files
│           ├── solar.json
│           ├── mdi.json
│           ├── ph.json
│           └── ...
├── src/
│   ├── components/
│   │   ├── ComponentPreview.jsx  # Component code generator & preview
│   │   ├── GlobalSearch.jsx      # Global search across all sets
│   │   ├── IconGrid.jsx          # Icon grid display component
│   │   ├── SearchBar.jsx         # Local search within a set
│   │   └── SetSelector.jsx       # Searchable icon set dropdown
│   ├── App.jsx                   # Main application component
│   ├── App.css                   # Application styles
│   └── main.jsx                  # Entry point
├── package.json
└── README.md
```

## 🎯 Use Cases

- **Design Systems**: Quickly find and copy icons for your design system
- **Rapid Prototyping**: Speed up development by instantly generating icon components
- **Icon Discovery**: Explore thousands of icons across different styles and sets
- **Component Libraries**: Build custom icon libraries with consistent naming and formatting
- **Code Generation**: Eliminate manual SVG to JSX conversion work

## 🛠️ Adding More Icon Sets

The repository includes all icon sets from the [Iconify icon-sets](https://github.com/iconify/icon-sets) repository. To add or update icon sets:

1. **Add new JSON files**: Place additional icon set JSON files in `public/icon-sets/json/`
2. **Update collections.json**: Ensure the new set is listed in `collections.json`
3. **Restart the dev server**: Changes will be picked up automatically

```bash
# Example: Adding a new icon set
cp path/to/new-set.json public/icon-sets/json/
```

## 🔧 Customization

### For Vue.js Users
This app is built with React, but the core logic can be adapted for Vue:

1. Replace JSX with Vue templates
2. Modify component generation to use Vue's template syntax:
   ```vue
   <template>
     <svg :width="width" :height="height" v-bind="$attrs">
       <!-- SVG content -->
     </svg>
   </template>
   ```
3. Update the component naming convention to match Vue style guides

### For Angular Users
To adapt for Angular:

1. Create Angular components instead of React components
2. Use Angular's `[attr.width]` binding syntax
3. Modify the generated code to use Angular decorators and module structure
4. Update the component generation function in `ComponentPreview.jsx`

## 📦 Available Icon Sets

The browser includes all major open-source icon sets:

- **Solar** - Modern, clean icons
- **Material Design Icons** - Google's Material Design
- **Phosphor** - Flexible icon family
- **Heroicons** - Tailwind CSS icons
- **Lucide** - Beautiful, consistent icons
- **And 100+ more sets** with 200,000+ icons total

## 🤝 Contributing

Contributions are welcome! Here are some ways you can help:

1. **Add features**: Enhanced filtering, favorites, export options
2. **Improve performance**: Optimize global search for larger datasets
3. **Add framework support**: Generate components for Vue, Angular, Svelte, etc.
4. **Enhance UI**: Better mobile experience, dark/light themes
5. **Documentation**: Improve guides and examples

### Development
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚀 Production Build

```bash
npm run build
```

The built files will be in the `dist/` directory, ready to deploy to any static hosting service:

- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Use the `gh-pages` package

## 📝 Technical Details

### Performance Optimizations
- Icons are limited to 200 per view for smooth scrolling
- Global search limits to 50 sets and 100 results
- 300ms debounce on global search to prevent excessive fetching
- Virtual scrolling ready for large datasets

### Component Generation Logic
- Converts kebab-case/camelCase SVG attributes to JSX format
- Generates TypeScript-compatible component signatures
- Preserves original SVG structure while adding React props
- Creates unique component names using `{SetPrefix}{IconName}` pattern

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

Icon data is sourced from [Iconify](https://iconify.design/) and is subject to their respective licenses.

## 🙏 Acknowledgments

- [Iconify](https://iconify.design/) for the amazing icon library
- All icon set authors and contributors
- [Vite](https://vitejs.dev/) for the build tooling
- [React](https://reactjs.org/) for the UI framework

## 🌟 Support

If you find this project useful, please consider:
- ⭐ Starring the repository
- 🐛 Reporting issues
- 💡 Suggesting features
- 🔀 Contributing code

## 📞 Contact

- Create an issue for bugs or feature requests
- Star the repo to show your support

---

**Made with ❤️ for the React community**

*Search less, build more with Iconify Browser!*