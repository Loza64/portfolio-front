import { Navigate, useParams } from 'react-router'
import { isSection, SectionsEnum } from '@/enum/sections'
import HomePage from '@/features/HomePage'

export default function Home() {
  const { section = SectionsEnum.HOME } = useParams()
  if (!isSection(section)) {
    return <Navigate to="/" replace />
  }
  return <HomePage initialSection={section} />
}
