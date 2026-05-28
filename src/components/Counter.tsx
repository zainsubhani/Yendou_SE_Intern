import { useCounter } from '../context/useCounter'

type CounterProps = {
  onIncremented: (count: number) => void
}

export function Counter({ onIncremented }: CounterProps) {
  const { count, increment } = useCounter()

  const handleIncrement = () => {
    const nextCount = count + 1

    increment()
    onIncremented(nextCount)
  }

  return (
    <div className="counter-widget">
      <p className="counter-value">Current count {count}</p>
      <button
        type="button"
        className="increment-button"
        onClick={handleIncrement}
        aria-label="Increment counter by one"
      >
        +1
      </button>
    </div>
  )
}
