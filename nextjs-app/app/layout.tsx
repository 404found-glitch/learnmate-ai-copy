import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'LearnAI - Educational AI Tools',
  description: 'AI-powered learning tools: Flashcard Maker, Quiz Generator, and Study Buddy',
  keywords: ['AI learning', 'flashcards', 'quiz generator', 'study buddy', 'education tools'],
  authors: [{ name: 'LearnAI Team' }],
  openGraph: {
    title: 'LearnAI - Educational AI Tools',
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
        <header
          role="banner"
          className="w-full py-4 shadow-sm bg-white sticky top-0 z-50"
        >
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
            <h1 className="text-xl font-bold text-indigo-600">LearnAI</h1>
            <nav role="navigation">
              <ul className="flex space-x-6 text-sm font-medium">
                <li><a href="/" className="hover:text-indigo-500">Home</a></li>
                <li><a href="/tools" className="hover:text-indigo-500">Tools</a></li>
                <li><a href="/about" className="hover:text-indigo-500">About</a></li>
              </ul>
            </nav>
          </div>
        </header>

        <main role="main" className="min-h-screen max-w-7xl mx-auto px-6 py-8">
          {children}
        </main>

        <footer
          role="contentinfo"
          className="w-full py-6 mt-12 border-t bg-white"
        >
          <div className="max-w-7xl mx-auto px-6 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} LearnAI. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  )
}
