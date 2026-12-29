import { Suspense } from 'react'
import HomeContent from './HomeContent'
import HomeNewsStrip from './components/HomeNewsStrip'

export default function Home() {
  return <HomeContent newsStrip={<Suspense fallback={null}><HomeNewsStrip /></Suspense>} />
}
