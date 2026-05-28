import { Toaster } from 'sonner'

export function Toast() {
  return (
    <Toaster
      position="bottom-right"
      gap={12}
      offset={32}
      mobileOffset={{ right: 16, bottom: 16, left: 16 }}
      containerAriaLabel="Notifications"
    />
  )
}
