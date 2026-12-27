import { Routes } from '@generouted/react-router'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './config/queryClient'

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes />
    </QueryClientProvider>
  )
}
