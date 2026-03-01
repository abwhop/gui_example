import { AppProvider } from '@/presentation/context/AppContext'
import AppLayout from '@/presentation/components/layout/AppLayout'

export default function App() {
  return (
    <AppProvider>
      <AppLayout />
    </AppProvider>
  )
}
