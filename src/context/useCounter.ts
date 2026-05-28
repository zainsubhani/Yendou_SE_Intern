import { useContext } from 'react'
import { CounterContext } from './counterContextValue'

export function useCounter() {
  const context = useContext(CounterContext)

  if (!context) {
    throw new Error('useCounter must be used within a CounterProvider')
  }

  return context
}
