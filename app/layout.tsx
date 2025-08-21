import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Study Sphere - Educational AI Tools',
  description: 'AI-powered learning tools: Flashcard Maker, Quiz Generator, and Study Buddy',
  keywords: ['AI learning', 'flashcards', 'quiz generator', 'study buddy', 'education tools'],
  authors: [{ name: 'Study Sphere Team' }],
  openGraph: {
    title: 'Study Sphere - Educational AI Tools',
    description: 'Boost your learning with AI-powered flashcards, quizzes, and study assistance.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head />
      <body
        className={`${inter.className} bg-gray-50 text-gray-900 antialiased`}
      >
        {/* Header */}
        <header
          role="banner"
          className="w-full py-4 shadow-sm bg-white sticky top-0 z-50"
        >
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
            <h1 className="text-xl font-bold text-indigo-600">Study Sphere</h1>
          </div>
        </header>

        {/* Page Content */}
        <main role="main" className="min-h-screen max-w-7xl mx-auto px-6 py-8">
          {children}
        </main>

        {/* Footer */}
        <footer
          role="contentinfo"
          className="w-full py-6 mt-12 border-t bg-white"
        >
          <div className="max-w-7xl mx-auto px-6 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Study Sphere. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  )
}
