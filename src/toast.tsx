import { toast } from 'sonner'
import { IncrementToast } from './components/IncrementToast'

export function showIncrementToast(count: number) {
  toast.custom(() => <IncrementToast count={count} />, {
    duration: 2600,
    unstyled: true,
  })
}
