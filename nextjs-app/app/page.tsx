'use client'

import { useState } from 'react'

interface Flashcard {
  front: string
  back: string
}

interface QuizQuestion {
  question: string
  options: string[]
  correct: number
  explanation: string
}

export default function LearnAI() {
  const [activeTab, setActiveTab] = useState('flashcards')
  const [loading, setLoading] = useState(false)

  // Flashcard states
  const [notes, setNotes] = useState('')
  const [flashcards, setFlashcards] = useState<Flashcard[]>([])
  const [currentCard, setCurrentCard] = useState(0)
  const [flipped, setFlipped] = useState(false)

  // Quiz states
  const [quizText, setQuizText] = useState('')
  const [quiz, setQuiz] = useState<QuizQuestion[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)

  // Study Buddy states
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [chatHistory, setChatHistory] = useState<{ question: string, answer: string }[]>([])

  const generateFlashcards = async () => {
    if (!notes.trim()) return
    setLoading(true)
    try {
      const response = await fetch('/api/flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes })
      })
      const data = await response.json()
      if (data.flashcards) {
        setFlashcards(data.flashcards)
        setCurrentCard(0)
        setFlipped(false)
      }
    } catch (error) {
      console.error('Error generating flashcards:', error)
    }
    setLoading(false)
  }

  const generateQuiz = async () => {
    if (!quizText.trim()) return
    setLoading(true)
    try {
      const response = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: quizText })
      })
      const data = await response.json()
      if (data.quiz) {
        setQuiz(data.quiz)
        setCurrentQuestion(0)
        setSelectedAnswer(null)
        setShowResults(false)
        setScore(0)
      }
    } catch (error) {
      console.error('Error generating quiz:', error)
    }
    setLoading(false)
  }

  const askStudyBuddy = async () => {
    if (!question.trim()) return
    setLoading(true)
    try {
      const response = await fetch('/api/study-buddy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      })
      const data = await response.json()
      if (data.answer) {
        const newChat = { question, answer: data.answer }
        setChatHistory(prev => [...prev, newChat])
        setAnswer(data.answer)
        setQuestion('')
      }
    } catch (error) {
      console.error('Error asking study buddy:', error)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start py-10 px-4">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-2">📚 LearnAI</h1>
        <p className="text-lg opacity-80">AI-Powered Educational Tools</p>
      </div>

      {/* Feature cards row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl w-full mb-10">
        {[
          { id: 'flashcards', label: '🃏 Flashcards', desc: 'Make Flashcards' },
          { id: 'quiz', label: '📝 Quiz', desc: 'Create Quiz' },
          { id: 'study-buddy', label: '🤖 Study Buddy', desc: 'Ask Questions' }
        ].map(tab => (
          <div
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`feature-card text-center ${activeTab === tab.id ? 'ring-2 ring-blue-400' : ''}`}
          >
            <h2 className="text-xl font-semibold mb-2">{tab.label}</h2>
            <p className="text-sm">{tab.desc}</p>
          </div>
        ))}
      </div>

      {/* Content card (prompt + output) */}
      <div className="prompt-card w-full max-w-4xl">
        {activeTab === 'flashcards' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">🃏 Flashcard Maker</h2>
            {flashcards.length === 0 ? (
              <div>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Paste your study notes here..."
                  className="w-full h-40 p-4 rounded-lg border bg-gray-100 text-black focus:ring-2 focus:ring-blue-400"
                />
                <button
                  onClick={generateFlashcards}
                  disabled={loading || !notes.trim()}
                  className="mt-4 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg disabled:opacity-50"
                >
                  {loading ? 'Generating...' : 'Generate Flashcards'}
                </button>
              </div>
            ) : (
              <div>
                <p className="mb-4">Card {currentCard + 1} of {flashcards.length}</p>
                <div
                  className={`flashcard mb-6 cursor-pointer`}
                  onClick={() => setFlipped(!flipped)}
                >
                  <div className="flashcard-inner">
                    <div className="flashcard-front bg-blue-200 p-6 rounded-lg">
                      <p>{flashcards[currentCard]?.front}</p>
                    </div>
                    <div className="flashcard-back bg-green-200 p-6 rounded-lg">
                      <p>{flashcards[currentCard]?.back}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'quiz' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">📝 Quiz Maker</h2>
            {/* Similar handling as before */}
            <p>Quiz content goes here...</p>
          </div>
        )}

        {activeTab === 'study-buddy' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">🤖 Study Buddy</h2>
            <p>Ask your study questions here...</p>
          </div>
        )}
      </div>
    </div>
  )
}
