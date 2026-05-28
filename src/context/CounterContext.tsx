import {
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { CounterContext } from './counterContextValue'

type CounterProviderProps = {
  children: ReactNode
}

export function CounterProvider({ children }: CounterProviderProps) {
  const [count, setCount] = useState(0)

  const increment = useCallback(() => {
    setCount((currentCount) => currentCount + 1)
  }, [])

  const value = useMemo(
    () => ({
      count,
      increment,
    }),
    [count, increment],
  )

  return (
    <CounterContext.Provider value={value}>{children}</CounterContext.Provider>
  )
}
