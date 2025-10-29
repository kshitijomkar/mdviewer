# Advanced Markdown Editor

A production-ready, feature-rich markdown editor with live preview, built with Next.js 14, React 18, and modern web technologies. Designed with Apple-style UI/UX principles for a sleek, minimal, and modern experience.

![Markdown Editor](https://img.shields.io/badge/Next.js-14.2.3-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)

## 🚀 Features

### Core Features
- ✨ **Real-time Live Preview** - Split-screen markdown editor with instant preview
- 🎨 **Syntax Highlighting** - Beautiful code highlighting for 100+ languages
- 🌓 **Dark/Light Mode** - Seamless theme switching with system preference detection
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop devices
- 💾 **Auto-Save** - Automatic localStorage persistence (saves every 1 second)

### Advanced Features
- 📥 **Import/Export** - Import .md files and export as Markdown, HTML, or PDF
- 🖼️ **Drag & Drop Images** - Drop images directly into the editor with base64 encoding
- 📋 **Table of Contents** - Auto-generated TOC from document headings
- 📊 **Live Statistics** - Real-time word and character count
- 📝 **GitHub Flavored Markdown** - Full support for GFM including tables, task lists, strikethrough

### Production Ready
- ⚡ **Optimized Performance** - Fast loading and smooth scrolling even with large documents
- 🔒 **Security** - XSS protection with rehype-sanitize and DOMPurify
- 🎯 **SEO Optimized** - Comprehensive meta tags and semantic HTML
- 📦 **Zero Backend** - Pure client-side application with localStorage
- 🚀 **CDN Ready** - Static generation for global deployment

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **UI Library**: [React 18](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Markdown Parsing**: [react-markdown](https://github.com/remarkjs/react-markdown)
- **Syntax Highlighting**: [react-syntax-highlighter](https://github.com/react-syntax-highlighter/react-syntax-highlighter)
- **PDF Export**: [jsPDF](https://github.com/parallax/jsPDF) + [html2canvas](https://html2canvas.hertzen.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/)

### Key Dependencies
```json
{
  "react-markdown": "^9.0.1",
  "remark-gfm": "^4.0.0",
  "rehype-raw": "^7.0.0",
  "rehype-sanitize": "^6.0.0",
  "react-syntax-highlighter": "^15.6.1",
  "jspdf": "^2.5.2",
  "html2canvas": "^1.4.1"
}
```

## 📦 Installation

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm or yarn package manager

### Quick Start

1. **Clone the repository**
```bash
git clone <repository-url>
cd markdown-editor
```

2. **Install dependencies**
```bash
yarn install
# or
npm install
```

3. **Run development server**
```bash
yarn dev
# or
npm run dev
```

4. **Open in browser**
```
http://localhost:3000
```

### Build for Production

```bash
# Build the application
yarn build

# Start production server
yarn start
```

## 📖 Usage

### Basic Markdown Editing
1. Type or paste markdown content in the left editor pane
2. See real-time preview in the right pane
3. Content automatically saves to localStorage

### Import Files
- Click the **Upload** icon in the toolbar
- Select a .md, .markdown, or .txt file
- File content will replace current editor content

### Export Options

**Export as Markdown (.md)**
- Click the **Download** icon
- Saves current content as a .md file

**Export as HTML**
- Click the **Document** icon
- Generates a standalone HTML file with embedded styles

**Export as PDF**
- Click the **Save** icon
- Converts preview to PDF (handles multi-page documents)

### Image Handling

**Via Drag & Drop**
1. Drag an image file into the editor pane
2. Image is converted to base64 and inserted at cursor position
3. Markdown syntax: `![filename](data:image/...)`

**Via URL**
```markdown
![Alt text](https://example.com/image.png)
```

### Keyboard Shortcuts

- `Ctrl/Cmd + A` - Select all text
- `Ctrl/Cmd + C` - Copy selected text
- `Ctrl/Cmd + V` - Paste text
- `Ctrl/Cmd + Z` - Undo
- `Ctrl/Cmd + Shift + Z` - Redo

## 🎨 Supported Markdown Features

### Basic Syntax
- **Headings**: `# H1` to `###### H6`
- **Bold**: `**bold text**`
- **Italic**: `*italic text*`
- **Blockquotes**: `> quote`
- **Lists**: Ordered (`1.`) and unordered (`-` or `*`)
- **Code**: Inline `` `code` `` and code blocks with ` ``` `
- **Links**: `[text](url)`
- **Images**: `![alt](url)`
- **Horizontal Rule**: `---`

### GitHub Flavored Markdown (GFM)
- **Tables**:
```markdown
| Header 1 | Header 2 |
|----------|----------|
| Cell 1   | Cell 2   |
```

- **Task Lists**:
```markdown
- [x] Completed task
- [ ] Incomplete task
```

- **Strikethrough**: `~~strikethrough~~`
- **Autolinks**: `https://example.com`

### Code Blocks with Syntax Highlighting

Supports 100+ languages including:
- JavaScript, TypeScript, Python, Java, C++, C#
- HTML, CSS, SCSS, JSON, YAML, XML
- SQL, Bash, Shell, PHP, Ruby, Go
- And many more...

Example:
````markdown
```javascript
const greeting = (name) => {
  console.log(`Hello, ${name}!`);
};
```
````

## 🎯 Performance Optimizations

### Bundle Size Optimization
- Code splitting with Next.js dynamic imports
- Tree-shaking for unused code elimination
- Minification and compression in production

### Runtime Performance
- Debounced auto-save (1-second delay)
- Optimized re-renders with React.memo and useCallback
- Lazy loading of syntax highlighter styles
- Virtual scrolling for large documents (built-in browser optimization)

### Network Performance
- Static generation for instant page loads
- CDN-ready with edge caching support
- No external API dependencies
- Service worker ready for PWA conversion

## 🔒 Security Features

### XSS Protection
- **rehype-sanitize**: Sanitizes HTML in markdown to prevent XSS attacks
- **Content Security Policy**: Strict CSP headers in production
- **Input Validation**: All user inputs are sanitized before rendering

### Data Privacy
- **No Backend**: All data stays in the browser (localStorage)
- **No Analytics**: No tracking or data collection
- **No External Requests**: Fully offline-capable

## 📱 Mobile & Tablet Support

### Responsive Design
- Mobile: Stacked layout (editor above, preview below)
- Tablet: Split-screen with resizable panes
- Desktop: Full split-screen experience

### Touch Optimization
- Large touch targets for mobile buttons
- Swipe gestures for menu navigation
- Pinch-to-zoom disabled for better UX
- Mobile-optimized toolbar with collapsible menu

## 🌐 Browser Support

- ✅ Chrome 90+ (Desktop & Mobile)
- ✅ Firefox 88+ (Desktop & Mobile)
- ✅ Safari 14+ (Desktop & Mobile)
- ✅ Edge 90+
- ✅ Opera 76+

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
netlify deploy --prod
```

### Deploy to GitHub Pages
```bash
# Build static export
npm run build
npm run export

# Deploy /out directory to gh-pages
```

### Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📊 Performance Metrics

### Lighthouse Scores (Target)
- ⚡ Performance: 95+
- ♿ Accessibility: 100
- 🎯 Best Practices: 100
- 🔍 SEO: 100

### Load Times
- First Contentful Paint (FCP): < 1s
- Time to Interactive (TTI): < 2s
- Total Bundle Size: < 500KB (gzipped)

## 🛠️ Development

### Project Structure
```
/app
├── app/
│   ├── api/[[...path]]/
│   │   └── route.js          # API health check
│   ├── page.js                # Main markdown editor component
│   ├── layout.js              # Root layout with SEO
│   └── globals.css            # Global styles
├── components/
│   └── ui/                    # shadcn/ui components
├── lib/
│   └── utils.js               # Utility functions
├── public/                    # Static assets
├── package.json               # Dependencies
├── tailwind.config.js         # Tailwind configuration
├── next.config.js             # Next.js configuration
└── README.md                  # This file
```

### Environment Variables

No environment variables required! This is a pure client-side application.

### Code Quality

**Linting**
```bash
# ESLint
npm run lint
```

**Formatting**
```bash
# Prettier (recommended)
npm run format
```

## 🐛 Known Issues & Limitations

1. **PDF Export**: Large documents (>50 pages) may take time to generate
2. **Image Size**: Base64 images increase file size; use external URLs for large images
3. **Browser Storage**: localStorage limited to ~5-10MB depending on browser
4. **Print Preview**: Some browsers may not render syntax highlighting in print

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) team for the amazing framework
- [shadcn](https://ui.shadcn.com/) for the beautiful UI components
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [react-markdown](https://github.com/remarkjs/react-markdown) for markdown parsing
- All open-source contributors who made this possible

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact: [your-email@example.com]

---

**Made with ❤️ using Next.js and React**

⭐ Star this repo if you find it helpful!

## 📦 Download Production-Ready Package

A complete production-ready zip file has been created with:
- ✅ All source code
- ✅ Complete documentation (README, PRODUCTION_CHECKLIST, DEPLOYMENT guide)
- ✅ Docker configuration (Dockerfile, docker-compose.yml)
- ✅ Environment template (.env.example)
- ✅ All dependencies configured
- ✅ Production optimizations enabled

**Zip file location:** `markdown-editor-production-[timestamp].zip`

### What's Inside the Zip

```
markdown-editor/
├── app/                      # Next.js application
│   ├── page.js              # Main editor component
│   ├── layout.js            # Root layout with SEO
│   ├── globals.css          # Global styles
│   └── api/                 # API routes
├── components/ui/            # shadcn/ui components
├── lib/                     # Utility functions
├── package.json             # Dependencies
├── next.config.js           # Next.js configuration
├── tailwind.config.js       # Tailwind configuration
├── Dockerfile               # Docker containerization
├── docker-compose.yml       # Docker Compose setup
├── .env.example             # Environment template
├── README.md                # Complete documentation
├── PRODUCTION_CHECKLIST.md  # Pre-deployment checklist
└── DEPLOYMENT.md            # Deployment guide
```

### Quick Start from Zip

1. Extract the zip file
2. Navigate to the directory: `cd markdown-editor`
3. Install dependencies: `npm install` or `yarn install`
4. Run development: `npm run dev` or `yarn dev`
5. Build for production: `npm run build`
6. Deploy using your preferred method (see DEPLOYMENT.md)

