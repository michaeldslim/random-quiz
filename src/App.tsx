import { useState } from 'react'
import './App.css'
import popQuiz from './context/popQuiz'

function App() {
  const [currentIdx, setCurrentIdx] = useState<number>(() => Math.floor(Math.random() * popQuiz.length))
  const [showAnswer, setShowAnswer] = useState(false)
  const [history, setHistory] = useState<number[]>([])

  const goRandom = () => {
    setHistory((h) => [...h, currentIdx])
    if (popQuiz.length <= 1) return
    let next = currentIdx
    while (next === currentIdx) {
      next = Math.floor(Math.random() * popQuiz.length)
    }
    setCurrentIdx(next)
    setShowAnswer(false)
  }

  const goNextSequential = () => {
    setHistory((h) => [...h, currentIdx])
    if (popQuiz.length <= 1) return
    setCurrentIdx((idx) => (idx + 1) % popQuiz.length)
    setShowAnswer(false)
  }

  const goPrev = () => {
    setHistory((h) => {
      if (h.length === 0) return h
      const prev = h[h.length - 1]
      setCurrentIdx(prev)
      setShowAnswer(false)
      return h.slice(0, -1)
    })
  }

  const current = popQuiz[currentIdx]

  return (
    <div className="app">
      <div className="controls">
        <button className="btn" onClick={goPrev} disabled={history.length === 0} aria-label="Previous quiz">Previous</button>
        <button className="btn" onClick={goRandom} aria-label="Random quiz">Random</button>
        <button className="btn primary" onClick={goNextSequential} aria-label="Next quiz">Next</button>
      </div>

      <div className="quiz-box" role="region" aria-live="polite">
        <div className="meta">Quiz {current.id} of {popQuiz.length}</div>
        <div className="question">{current.quiz}</div>

        {showAnswer && (
          <div className="answer">{current.answer}</div>
        )}

        <div className="actions">
          <button className="btn" onClick={() => setShowAnswer((s) => !s)}>{showAnswer ? 'Hide Answer' : 'Show Answer'}</button>
        </div>
      </div>
    </div>
  )
}

export default App

