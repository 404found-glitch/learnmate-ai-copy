'use client'

import { useState } from 'react'

export default function StudySphere() {
  const [activeTab, setActiveTab] = useState<'flashcards' | 'quiz' | 'study-buddy'>('flashcards')
  const [loading, setLoading] = useState(false)

  // Inputs
  const [notes, setNotes] = useState('')
  const [quizText, setQuizText] = useState('')
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [chatHistory, setChatHistory] = useState<{ question: string, answer: string }[]>([])

  // Dummy functions (backend not included)
  const generateFlashcards = async () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 1000)
  }

  const generateQuiz = async () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 1000)
  }

  const askStudyBuddy = async () => {
    if (!question.trim()) return
    setLoading(true)
    setTimeout(() => {
      const newAns = `This is an AI-generated answer for: ${question}`
      setAnswer(newAns)
      setChatHistory(prev => [...prev, { question, answer: newAns }])
      setQuestion('')
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start py-10 px-4">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-2">📚 Study Sphere</h1>
        <p className="text-lg opacity-80">AI-Powered Educational Tools</p>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl w-full mb-10">
        {[
          { id: 'flashcards', label: '🃏 Flashcards', desc: 'Revise smarter with AI-generated flashcards. Memorize key concepts, review topics quickly, and strengthen long-term recall.' },
          { id: 'quiz', label: '📝 Quiz', desc: 'Test your knowledge with interactive quizzes and instant feedback. Challenge yourself, track your progress, and make learning fun.' },
          { id: 'study-buddy', label: '🤖 Study Buddy', desc: 'Your AI-powered companion to simplify tough concepts, answer questions, and keep you focused during study sessions.' }
        ].map(tab => (
          <div
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`feature-card ${activeTab === tab.id ? 'ring-2 ring-blue-400' : ''}`}
          >
            <h2 className="text-xl font-semibold mb-2">{tab.label}</h2>
            <p className="text-sm">{tab.desc}</p>
          </div>
        ))}
      </div>

      {/* Prompt Card */}
      <div className="prompt-card w-full max-w-4xl">
        {activeTab === 'flashcards' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">🃏 Flashcard Maker</h2>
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
        )}

        {activeTab === 'quiz' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">📝 Quiz Maker</h2>
            <textarea
              value={quizText}
              onChange={(e) => setQuizText(e.target.value)}
              placeholder="Paste your study notes here for quiz..."
              className="w-full h-40 p-4 rounded-lg border bg-gray-100 text-black focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={generateQuiz}
              disabled={loading || !quizText.trim()}
              className="mt-4 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg disabled:opacity-50"
            >
              {loading ? 'Generating...' : 'Generate Quiz'}
            </button>
          </div>
        )}

        {activeTab === 'study-buddy' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">🤖 Study Buddy</h2>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask your study questions here..."
              className="w-full h-32 p-4 rounded-lg border bg-gray-100 text-black focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={askStudyBuddy}
              disabled={loading || !question.trim()}
              className="mt-4 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg disabled:opacity-50"
            >
              {loading ? 'Thinking...' : 'Ask Study Buddy'}
            </button>

            {/* Chat History */}
            <div className="mt-4 space-y-3">
              {chatHistory.map((chat, i) => (
                <div key={i} className="p-3 bg-gray-100 rounded-lg">
                  <p className="font-semibold">Q: {chat.question}</p>
                  <p className="text-sm text-gray-700">A: {chat.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
