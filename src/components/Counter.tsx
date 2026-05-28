import { useCounter } from '../context/useCounter'

export function Counter() {
  const { count, increment } = useCounter()

  return (
    <div className="counter-widget">
      <p className="counter-value">Current count {count}</p>
      <button
        type="button"
        className="increment-button"
        onClick={increment}
        aria-label="Increment counter by one"
      >
        +1
      </button>
    </div>
  )
}
