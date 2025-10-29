# Changelog

All notable changes to this project will be documented in this file.

## [1.0.0] - 2025-01-29

### Added
- ✨ Real-time markdown preview with split-screen layout
- 🎨 Syntax highlighting for 100+ programming languages
- 🌓 Dark/Light mode with system preference detection
- 📱 Fully responsive design (mobile, tablet, desktop)
- 💾 Auto-save to localStorage with 1-second debounce
- 📥 Import markdown files (.md, .markdown, .txt)
- 📤 Export to Markdown, HTML, and PDF formats
- 🖼️ Drag & drop image upload with base64 encoding
- 📋 Auto-generated table of contents from headings
- 📊 Real-time word and character count
- 📝 GitHub Flavored Markdown support (tables, task lists, etc.)
- 🔒 XSS protection and content sanitization
- ⚡ Performance optimizations and code splitting
- 📚 Comprehensive documentation

### Fixed
- 🐛 Storage quota management and validation
- 🐛 Image upload size limits (5MB max)
- 🐛 File import size limits (10MB max)
- 🐛 Memory leaks from event listeners and timers
- 🐛 Export error handling with try-catch blocks
- 🐛 Mobile menu state management
- 🐛 PDF generation loading states
- 🐛 localStorage QuotaExceededError handling
- 🐛 URL and blob cleanup after downloads
- 🐛 Input validation for file types and sizes

### Security
- 🔒 XSS protection via rehype-sanitize
- 🔒 Input validation for all file operations
- 🔒 File size limits enforced
- 🔒 MIME type validation
- 🔒 Content Security Policy headers
- 🔒 Secure export generation

### Performance
- ⚡ Debounced auto-save operations
- ⚡ Optimized re-renders with useCallback
- ⚡ Memory-efficient blob and URL handling
- ⚡ Compressed PDF generation
- ⚡ Code splitting and tree shaking

## [Future Releases]

### Planned Features
- [ ] Multi-document tabs
- [ ] Search and replace functionality
- [ ] Markdown templates library
- [ ] Custom themes support
- [ ] Export to DOCX format
- [ ] Vim/Emacs keybindings
- [ ] Plugin system for extensions
