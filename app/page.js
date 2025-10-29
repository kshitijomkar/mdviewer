'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { Moon, Sun, Download, Upload, FileText, Copy, Trash2, Save, Menu, X, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { toast } from 'sonner'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import rehypeSanitize from 'rehype-sanitize'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

const DEFAULT_CONTENT = `# Welcome to Advanced Markdown Editor

This is a **production-ready** markdown editor with live preview.

## Features

- ✨ Real-time preview
- 🎨 Syntax highlighting
- 📱 Fully responsive
- 🌓 Dark/Light mode
- 💾 Auto-save to localStorage
- 📥 Import/Export markdown files
- 📄 Export to PDF & HTML
- 🖼️ Drag & drop images
- 📋 Table of contents

## Code Example

\`\`\`javascript
const greeting = (name) => {
  console.log(\`Hello, \${name}!\`);
};

greeting('World');
\`\`\`

## Table Example

| Feature | Status |
|---------|--------|
| Editor | ✅ |
| Preview | ✅ |
| Export | ✅ |

## Task List

- [x] Create editor
- [x] Add preview
- [x] Implement dark mode
- [ ] Your next feature

> Start editing the left panel to see changes in real-time!

---

**Try dragging an image into the editor!**`

// Constants for file size limits
const MAX_IMAGE_SIZE = 5 * 1024 * 1024 // 5MB
const MAX_STORAGE_SIZE = 4.5 * 1024 * 1024 // 4.5MB for localStorage

export default function App() {
  const [markdown, setMarkdown] = useState('')
  const [theme, setTheme] = useState('light')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [wordCount, setWordCount] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [isExporting, setIsExporting] = useState(false)
  const textareaRef = useRef(null)
  const previewRef = useRef(null)
  const fileInputRef = useRef(null)

  // Initialize theme and content
  useEffect(() => {
    try {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
      const savedTheme = localStorage.getItem('md-editor-theme') || systemTheme
      setTheme(savedTheme)
      
      const savedContent = localStorage.getItem('md-editor-content')
      setMarkdown(savedContent || DEFAULT_CONTENT)
    } catch (error) {
      console.error('Error loading saved data:', error)
      setMarkdown(DEFAULT_CONTENT)
    }

    // Cleanup function
    return () => {
      // Clear any pending timers
    }
  }, [])

  // Auto-save to localStorage with error handling
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        // Check storage size
        const size = new Blob([markdown]).size
        if (size > MAX_STORAGE_SIZE) {
          toast.error('Content too large for auto-save. Consider exporting to file.')
          return
        }
        localStorage.setItem('md-editor-content', markdown)
      } catch (error) {
        console.error('Error saving to localStorage:', error)
        if (error.name === 'QuotaExceededError') {
          toast.error('Storage quota exceeded. Please clear some data or export to file.')
        }
      }
    }, 1000)
    return () => clearTimeout(timer)
  }, [markdown])

  // Update stats
  useEffect(() => {
    const words = markdown.trim().split(/\s+/).filter(Boolean).length
    const chars = markdown.length
    setWordCount(words)
    setCharCount(chars)
  }, [markdown])

  // Theme toggle
  const toggleTheme = useCallback(() => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    try {
      localStorage.setItem('md-editor-theme', newTheme)
      toast.success(`Switched to ${newTheme} mode`)
    } catch (error) {
      console.error('Error saving theme:', error)
    }
  }, [theme])

  // Handle drag and drop with validation
  const handleDrop = useCallback((e) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    
    if (!file) {
      toast.error('No file detected')
      return
    }

    if (!file.type.startsWith('image/')) {
      toast.error('Please drop an image file (PNG, JPG, GIF, etc.)')
      return
    }

    if (file.size > MAX_IMAGE_SIZE) {
      toast.error(`Image too large (max ${MAX_IMAGE_SIZE / 1024 / 1024}MB). Use external URL instead.`)
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const base64 = event.target.result
        const cursorPos = textareaRef.current?.selectionStart || markdown.length
        const before = markdown.substring(0, cursorPos)
        const after = markdown.substring(cursorPos)
        const imageMarkdown = `\n![${file.name}](${base64})\n`
        
        // Check if adding this image would exceed storage
        const newContent = before + imageMarkdown + after
        const newSize = new Blob([newContent]).size
        if (newSize > MAX_STORAGE_SIZE) {
          toast.error('Adding this image would exceed storage limit. Use external URL instead.')
          return
        }
        
        setMarkdown(newContent)
        toast.success(`Image "${file.name}" added successfully!`)
      } catch (error) {
        console.error('Error processing image:', error)
        toast.error('Failed to process image')
      }
    }
    reader.onerror = () => {
      toast.error('Failed to read image file')
    }
    reader.readAsDataURL(file)
  }, [markdown])

  const handleDragOver = (e) => e.preventDefault()

  // Import markdown file with validation
  const handleImport = useCallback(() => {
    fileInputRef.current?.click()
    // Close mobile menu if open
    setIsMobileMenuOpen(false)
  }, [])

  const handleFileSelect = useCallback((e) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 10 * 1024 * 1024) { // 10MB limit for text files
      toast.error('File too large (max 10MB)')
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const content = event.target.result
        setMarkdown(content)
        toast.success(`File "${file.name}" imported successfully!`)
      } catch (error) {
        console.error('Error importing file:', error)
        toast.error('Failed to import file')
      }
    }
    reader.onerror = () => {
      toast.error('Failed to read file')
    }
    reader.readAsText(file)
    
    // Reset input
    e.target.value = ''
  }, [])

  // Export as markdown
  const exportMarkdown = useCallback(() => {
    try {
      const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `markdown-${Date.now()}.md`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      toast.success('Markdown file downloaded!')
      setIsMobileMenuOpen(false)
    } catch (error) {
      console.error('Error exporting markdown:', error)
      toast.error('Failed to export markdown')
    }
  }, [markdown])

  // Export as HTML
  const exportHTML = useCallback(() => {
    try {
      const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="generator" content="Advanced Markdown Editor">
  <title>Markdown Document</title>
  <style>
    body { 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; 
      max-width: 800px; 
      margin: 0 auto; 
      padding: 2rem; 
      line-height: 1.6; 
      color: #333;
    }
    h1, h2, h3, h4, h5, h6 { margin-top: 1.5em; margin-bottom: 0.5em; font-weight: 600; }
    h1 { font-size: 2em; border-bottom: 1px solid #eee; padding-bottom: 0.3em; }
    h2 { font-size: 1.5em; border-bottom: 1px solid #eee; padding-bottom: 0.3em; }
    code { 
      background: #f5f5f5; 
      padding: 0.2rem 0.4rem; 
      border-radius: 3px; 
      font-family: 'Courier New', monospace; 
      font-size: 0.9em; 
    }
    pre { 
      background: #f5f5f5; 
      padding: 1rem; 
      border-radius: 5px; 
      overflow-x: auto; 
      border: 1px solid #ddd;
    }
    pre code { background: none; padding: 0; }
    table { 
      border-collapse: collapse; 
      width: 100%; 
      margin: 1rem 0; 
      border: 1px solid #ddd;
    }
    th, td { 
      border: 1px solid #ddd; 
      padding: 0.5rem; 
      text-align: left; 
    }
    th { 
      background: #f5f5f5; 
      font-weight: 600; 
    }
    img { 
      max-width: 100%; 
      height: auto; 
      display: block; 
      margin: 1rem 0;
    }
    blockquote {
      border-left: 4px solid #ddd;
      margin: 1rem 0;
      padding-left: 1rem;
      color: #666;
    }
    a { color: #0066cc; text-decoration: none; }
    a:hover { text-decoration: underline; }
    ul, ol { padding-left: 2rem; }
    li { margin: 0.5rem 0; }
  </style>
</head>
<body>
  ${previewRef.current?.innerHTML || ''}
</body>
</html>`
      const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `markdown-${Date.now()}.html`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      toast.success('HTML file downloaded!')
      setIsMobileMenuOpen(false)
    } catch (error) {
      console.error('Error exporting HTML:', error)
      toast.error('Failed to export HTML')
    }
  }, [])

  // Export as PDF with loading state
  const exportPDF = useCallback(async () => {
    if (!previewRef.current) {
      toast.error('Preview not ready')
      return
    }
    
    setIsExporting(true)
    const toastId = toast.loading('Generating PDF... This may take a moment.')
    
    try {
      await new Promise(resolve => setTimeout(resolve, 100)) // Small delay for UI update
      
      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      })
      
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true
      })
      
      const imgWidth = 210
      const pageHeight = 297
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      let heightLeft = imgHeight
      let position = 0
      
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight
      
      while (heightLeft > 0) {
        position = heightLeft - imgHeight
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
        heightLeft -= pageHeight
      }
      
      pdf.save(`markdown-${Date.now()}.pdf`)
      toast.success('PDF downloaded successfully!', { id: toastId })
      setIsMobileMenuOpen(false)
    } catch (error) {
      console.error('Error generating PDF:', error)
      toast.error('Failed to generate PDF. Try with shorter content.', { id: toastId })
    } finally {
      setIsExporting(false)
    }
  }, [])

  // Copy to clipboard
  const copyToClipboard = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(markdown)
      toast.success('Copied to clipboard!')
      setIsMobileMenuOpen(false)
    } catch (error) {
      console.error('Error copying to clipboard:', error)
      toast.error('Failed to copy to clipboard')
    }
  }, [markdown])

  // Clear content with confirmation
  const clearContent = useCallback(() => {
    const confirmed = window.confirm('Are you sure you want to clear all content? This cannot be undone.')
    if (confirmed) {
      setMarkdown('')
      toast.success('Content cleared!')
      setIsMobileMenuOpen(false)
    }
  }, [])

  // Extract headings for TOC
  const extractHeadings = useCallback(() => {
    const headingRegex = /^#{1,6}\s+(.+)$/gm
    const headings = []
    let match
    while ((match = headingRegex.exec(markdown)) !== null) {
      const level = match[0].split(' ')[0].length
      const text = match[1]
      headings.push({ level, text })
    }
    return headings
  }, [markdown])

  const headings = extractHeadings()

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-neutral-950' : 'bg-white'}`}>
      {/* Header */}
      <header className={`border-b ${theme === 'dark' ? 'border-neutral-800 bg-neutral-900' : 'border-neutral-200 bg-white'} sticky top-0 z-50 backdrop-blur-lg bg-opacity-80`}>
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className={`w-6 h-6 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`} />
              <h1 className={`text-xl font-semibold ${theme === 'dark' ? 'text-white' : 'text-neutral-900'}`}>
                Markdown Editor
              </h1>
            </div>

            {/* Desktop Actions */}
            <TooltipProvider>
              <div className="hidden md:flex items-center gap-2">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={handleImport} disabled={isExporting}>
                      <Upload className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Import .md file</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={exportMarkdown} disabled={isExporting}>
                      <Download className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Export as Markdown</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={exportHTML} disabled={isExporting}>
                      <FileText className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Export as HTML</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={exportPDF} disabled={isExporting}>
                      <Save className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Export as PDF</TooltipContent>
                </Tooltip>

                <Separator orientation="vertical" className="h-6" />

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={copyToClipboard} disabled={isExporting}>
                      <Copy className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Copy to clipboard</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={clearContent} disabled={isExporting}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Clear content</TooltipContent>
                </Tooltip>

                <Separator orientation="vertical" className="h-6" />

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={toggleTheme}>
                      {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>{theme === 'light' ? 'Dark mode' : 'Light mode'}</TooltipContent>
                </Tooltip>
              </div>
            </TooltipProvider>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-2 grid grid-cols-4 gap-2">
              <Button variant="outline" size="sm" onClick={handleImport} disabled={isExporting}>
                <Upload className="w-4 h-4 mr-1" /> Import
              </Button>
              <Button variant="outline" size="sm" onClick={exportMarkdown} disabled={isExporting}>
                <Download className="w-4 h-4 mr-1" /> .md
              </Button>
              <Button variant="outline" size="sm" onClick={exportHTML} disabled={isExporting}>
                <FileText className="w-4 h-4 mr-1" /> HTML
              </Button>
              <Button variant="outline" size="sm" onClick={exportPDF} disabled={isExporting}>
                <Save className="w-4 h-4 mr-1" /> PDF
              </Button>
              <Button variant="outline" size="sm" onClick={copyToClipboard} disabled={isExporting}>
                <Copy className="w-4 h-4 mr-1" /> Copy
              </Button>
              <Button variant="outline" size="sm" onClick={clearContent} disabled={isExporting}>
                <Trash2 className="w-4 h-4 mr-1" /> Clear
              </Button>
              <Button variant="outline" size="sm" onClick={toggleTheme}>
                {theme === 'light' ? <Moon className="w-4 h-4 mr-1" /> : <Sun className="w-4 h-4 mr-1" />}
                {theme === 'light' ? 'Dark' : 'Light'}
              </Button>
            </div>
          )}
        </div>
      </header>

      {/* Main Editor */}
      <div className="flex flex-col md:flex-row h-[calc(100vh-120px)]">
        {/* Editor Pane */}
        <div className={`w-full md:w-1/2 border-b md:border-b-0 md:border-r ${theme === 'dark' ? 'border-neutral-800' : 'border-neutral-200'}`}>
          <div className="h-full flex flex-col">
            <div className={`px-4 py-2 border-b ${theme === 'dark' ? 'border-neutral-800 bg-neutral-900' : 'border-neutral-200 bg-neutral-50'}`}>
              <h2 className={`text-sm font-medium ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'}`}>
                ✏️ Editor (Drag & drop images here)
              </h2>
            </div>
            <textarea
              ref={textareaRef}
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              className={`w-full h-full p-6 font-mono text-sm resize-none focus:outline-none ${theme === 'dark' ? 'bg-neutral-950 text-neutral-100' : 'bg-white text-neutral-900'}`}
              placeholder="Start typing your markdown here..."
              spellCheck="false"
              disabled={isExporting}
            />
          </div>
        </div>

        {/* Preview Pane */}
        <div className="w-full md:w-1/2 flex flex-col">
          <div className={`px-4 py-2 border-b ${theme === 'dark' ? 'border-neutral-800 bg-neutral-900' : 'border-neutral-200 bg-neutral-50'}`}>
            <h2 className={`text-sm font-medium ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'}`}>
              👁️ Preview
            </h2>
          </div>
          
          <div className="flex-1 overflow-auto">
            {/* Table of Contents */}
            {headings.length > 0 && (
              <div className={`m-6 p-4 rounded-lg border ${theme === 'dark' ? 'bg-neutral-900 border-neutral-800' : 'bg-neutral-50 border-neutral-200'}`}>
                <h3 className={`text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-neutral-300' : 'text-neutral-700'}`}>
                  📋 Table of Contents
                </h3>
                <ul className="space-y-1">
                  {headings.map((heading, index) => (
                    <li
                      key={index}
                      style={{ marginLeft: `${(heading.level - 1) * 1}rem` }}
                      className={`text-sm ${theme === 'dark' ? 'text-neutral-400 hover:text-neutral-200' : 'text-neutral-600 hover:text-neutral-900'} cursor-pointer transition-colors`}
                    >
                      {heading.text}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Markdown Preview */}
            <div
              ref={previewRef}
              className={`px-6 pb-6 prose prose-sm md:prose-base max-w-none ${
                theme === 'dark'
                  ? 'prose-invert prose-headings:text-neutral-100 prose-p:text-neutral-300 prose-a:text-blue-400 prose-strong:text-neutral-100 prose-code:text-neutral-300 prose-pre:bg-neutral-900'
                  : 'prose-headings:text-neutral-900 prose-p:text-neutral-700 prose-a:text-blue-600 prose-strong:text-neutral-900 prose-code:text-neutral-700 prose-pre:bg-neutral-50'
              }`}
            >
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw, rehypeSanitize]}
                components={{
                  code({ node, inline, className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || '')
                    return !inline && match ? (
                      <SyntaxHighlighter
                        style={theme === 'dark' ? vscDarkPlus : oneLight}
                        language={match[1]}
                        PreTag="div"
                        customStyle={{
                          borderRadius: '0.5rem',
                          fontSize: '0.875rem',
                          padding: '1rem'
                        }}
                        {...props}
                      >
                        {String(children).replace(/\n$/, '')}
                      </SyntaxHighlighter>
                    ) : (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    )
                  }
                }}
              >
                {markdown || '*Start typing to see preview...*'}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <footer className={`border-t ${theme === 'dark' ? 'border-neutral-800 bg-neutral-900' : 'border-neutral-200 bg-neutral-50'} px-4 py-2`}>
        <div className="flex items-center justify-between text-xs">
          <div className={`flex items-center gap-4 ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'}`}>
            <span>Words: {wordCount}</span>
            <span>Characters: {charCount}</span>
            <span className="hidden md:inline">Auto-saved ✓</span>
          </div>
          <div className={theme === 'dark' ? 'text-neutral-500' : 'text-neutral-400'}>
            Made with ❤️
          </div>
        </div>
      </footer>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".md,.markdown,.txt"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  )
}
