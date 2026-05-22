import { useState } from 'react'
import './App.css'

interface IPopQuiz {
  id: number;
  quiz: string;
  answer: string;
}

const popQuiz: IPopQuiz[] = [
  {
    id: 1,
    quiz: "Why are you looking for a new role now?",
    answer: `I started as a full-stack engineer, but over the past 13 years, I've specialized in frontend development, including over 6 years with React and 5 years with React Native.

I've primarily worked in healthcare and e-commerce, where performance, reliability, and user experience are especially important.

Most recently, I worked as a Senior Technical Consultant at Phase2, supporting the Northwell Health platform team. My day-to-day work involved building and improving applications using React, React Native, and TypeScript.

One project I'm particularly proud of was leading a new AI-powered search experience using Vertex AI and LLMs in collaboration with the GCP team. I also led development of the Northwell Wait Times application using GraphQL, Tailwind, and shadcn/ui, improving performance, responsiveness, and overall usability. Although my primary focus was frontend engineering, I also contributed heavily to backend and platform efforts, including maintaining Node.js APIs, supporting CI/CD pipelines in Azure, and managing infrastructure in GCP.

Last July, I was laid off due to company-wide budget cuts that affected multiple teams, including mine. Since I hadn't taken a real break in over 10 years, I used the opportunity to recharge, spend time with my wife, and visit family in Korea.

After returning this January, I became highly focused on advancing my frontend and mobile development skills, particularly in React Native and Expo. I built several mobile applications from scratch and continued working on new product ideas while following a structured development plan to deepen my expertise.

Because I was deeply focused on product development and skill development during that period, I wasn't actively job-searching for part of the time. However, the experience significantly strengthened my frontend and mobile engineering skills, and I'm now fully prepared and excited to contribute to a new team.`,
  },
  {
    id: 2,
    quiz: "What kind of apps did you build?",
    answer: `I built a variety of apps, including productivity tools and utility-based applications. I mainly used React Native and Expo, and focused on features like state management, API integration, and user-friendly UI design.`
  },
  {
    id: 3,
    quiz: "What did you learn from that mobile development experience?",
    answer: `I learned how to stay disciplined over a long period and manage multiple projects at the same time. Technically, I improved my skills in React Native, especially in structuring scalable components and handling real-world app scenarios. Since I hadn't had many opportunities to build applications end-to-end before, this experience helped me strengthen my understanding of UI flows as well as both frontend and backend integration.`
  },
  {
    id: 4,
    quiz: "How would you describe your experience with React 18+?",
    answer: `I've been working with React professionally for several years, including hands-on experience with React 18 in production-scale applications. Most of my work has been focused on building complex frontend systems using functional components, hooks, and modern React architecture.

With React 18 specifically, I've worked with features like automatic batching, concurrent rendering behavior, and Suspense patterns for asynchronous UI flows. I've also used useTransition and useDeferredValue in scenarios where maintaining UI responsiveness was important, especially in data-heavy dashboards and search/filter experiences.

A large part of my experience involves:

* designing reusable component architectures,
* state management strategies,
* performance optimization,
* accessibility,
* and improving developer experience within large frontend codebases.

I've also collaborated closely with backend teams and product stakeholders in agile environments, and contributed to frontend standards, code reviews, and scalable design systems.

From an engineering perspective, I'm comfortable making architectural decisions around:

* component boundaries,
* rendering optimization,
* memoization strategies,
* lazy loading/code splitting,
* and balancing local vs global state.

I've used React in both web and React Native environments, though my strongest expertise is on enterprise web applications.`
  },
  {
    id: 5,
    quiz: "How would you describe your experience with React Query in enterprise-scale applications?",
    answer: `I've used React Query extensively in enterprise applications to manage server state, caching, synchronization, and async workflows. In large-scale systems, React Query became a key part of improving both frontend performance and developer productivity.

My experience includes:

* query and mutation management,
* cache invalidation strategies,
* optimistic updates,
* pagination/infinite scrolling,
* dependent queries,
* background refetching,
* and error/retry handling.`
  },
];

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

