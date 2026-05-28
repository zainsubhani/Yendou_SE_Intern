import { Counter } from './components/Counter'
import { Toast } from './components/Toast'
import { CounterProvider } from './context/CounterContext'
import { showIncrementToast } from './toast'
import './App.css'

function CounterExperience() {
  return (
    <>
      <main className="app-shell">
        <section className="counter-panel" aria-labelledby="counter-title">
          <p className="eyebrow">Yendou SWE case study</p>
          <h1 id="counter-title">Counter</h1>
          <Counter onIncremented={showIncrementToast} />
        </section>
      </main>

      <Toast />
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
