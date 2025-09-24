'use client'

import { FrameContext, FrameProvider as FarcasterFrameProvider } from '@farcaster/frame-sdk'
import { ReactNode } from 'react'

interface FrameProviderProps {
  children: ReactNode
}

export function FrameProvider({ children }: FrameProviderProps) {
  return (
    <FarcasterFrameProvider>
      <FrameContext.Consumer>
        {({ isFrame }) => (
          <div className="min-h-screen bg-bg">
            {children}
          </div>
        )}
      </FrameContext.Consumer>
    </FarcasterFrameProvider>
  )
}

