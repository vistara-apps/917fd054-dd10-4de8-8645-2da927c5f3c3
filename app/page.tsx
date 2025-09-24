import { FrameProvider } from '@/components/FrameProvider'
import { ConceptCraftrApp } from '@/components/ConceptCraftrApp'

export default function Home() {
  return (
    <FrameProvider>
      <ConceptCraftrApp />
    </FrameProvider>
  )
}

