import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 30,
    },
  },
})

export const queryKeys = {
  projects: ['projects'],
  categories: ['categories'],
  technicalSkills: ['skills', 'technical'],
  professionalSkills: ['skills', 'professional'],
  about: ['about'],
  services: ['services'],
}
