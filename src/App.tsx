import { useCallback, useState } from 'react'
import { Counter } from './components/Counter'
import { Toast } from './components/Toast'
import { CounterProvider } from './context/CounterContext'
import { useCounter } from './context/useCounter'
import './App.css'

function CounterExperience() {
  const { count } = useCounter()
  const [dismissedCount, setDismissedCount] = useState(0)
  const toastCount = count > 0 && dismissedCount !== count ? count : null

  const closeToast = useCallback(() => {
    setDismissedCount(count)
  }, [count])

  return (
    <>
      <main className="app-shell">
        <section className="counter-panel" aria-labelledby="counter-title">
          <p className="eyebrow">Yendou SWE case study</p>
          <h1 id="counter-title">Counter</h1>
          <Counter />
        </section>
      </main>

      <Toast count={toastCount} onClose={closeToast} />
    </>
  )
}

function App() {
  return (
    <CounterProvider>
      <CounterExperience />
    </CounterProvider>
  )
}

export default App
