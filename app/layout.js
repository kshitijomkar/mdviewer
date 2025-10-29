import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Advanced Markdown Editor - Production Ready',
  description: 'A production-ready, feature-rich markdown editor with live preview, syntax highlighting, dark mode, export to PDF/HTML, and drag-and-drop image support. Built with Next.js for optimal performance and SEO.',
  keywords: 'markdown, editor, live preview, syntax highlighting, dark mode, export PDF, export HTML, responsive, React, Next.js',
  authors: [{ name: 'Markdown Editor' }],
  creator: 'Markdown Editor',
  publisher: 'Markdown Editor',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Advanced Markdown Editor',
    description: 'Production-ready markdown editor with live preview and advanced features',
    siteName: 'Markdown Editor',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Advanced Markdown Editor',
    description: 'Production-ready markdown editor with live preview and advanced features',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>📝</text></svg>" />
      </head>
      <body className={inter.className}>
        {children}
        <Toaster 
          position="bottom-right"
          toastOptions={{
            style: {
              background: 'var(--background)',
              color: 'var(--foreground)',
              border: '1px solid var(--border)',
            },
          }}
        />
      </body>
    </html>
  )
}