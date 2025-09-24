'use client'

import { useState, useEffect } from 'react'
import { FrameHeader } from './FrameHeader'
import { InteractiveCard } from './InteractiveCard'
import { TextInput } from './TextInput'
import { Button } from './Button'
import { ChatBubble } from './ChatBubble'

type Step = 'welcome' | 'problem-framing' | 'mvp-generation' | 'pain-points' | 'launch-blueprint' | 'risks' | 'payment' | 'complete'

interface Message {
  id: string
  content: string
  variant: 'user' | 'assistant'
}

interface MVP {
  title: string
  description: string
  revenueModel: string
}

interface PainPoint {
  description: string
  frequency: 'low' | 'medium' | 'high'
  willingnessToPay: 'low' | 'medium' | 'high'
}

interface LaunchBlueprint {
  focusAreas: string[]
  acquisitionStrategy: string
  paymentStrategy: string
  pmfSignals: string[]
}

interface Risk {
  assumption: string
  validationStep: string
}

export function ConceptCraftrApp() {
  const [currentStep, setCurrentStep] = useState<Step>('welcome')
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [userInput, setUserInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [problemOneLiner, setProblemOneLiner] = useState('')
  const [mvpIdeas, setMvpIdeas] = useState<MVP[]>([])
  const [painPoints, setPainPoints] = useState<Record<string, PainPoint[]>>({})
  const [launchBlueprint, setLaunchBlueprint] = useState<LaunchBlueprint | null>(null)
  const [risks, setRisks] = useState<Risk[]>([])

  // Initialize session on mount
  useEffect(() => {
    initializeSession()
  }, [])

  const initializeSession = async () => {
    try {
      // For demo purposes, use a mock farcasterId
      const farcasterId = 'demo-user-123'

      const response = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ farcasterId }),
      })

      const data = await response.json()
      setSessionId(data.sessionId)

      // Add welcome message
      addMessage("Welcome to ConceptCraftr! I'm here to help you scope your MVP idea. What's the problem you're trying to solve? Tell me in one sentence, or just say 'lfg' if you want me to start!", 'assistant')
    } catch (error) {
      console.error('Failed to initialize session:', error)
    }
  }

  const addMessage = (content: string, variant: 'user' | 'assistant') => {
    const message: Message = {
      id: Date.now().toString(),
      content,
      variant,
    }
    setMessages(prev => [...prev, message])
  }

  const handleUserInput = async () => {
    if (!userInput.trim() || isLoading) return

    addMessage(userInput, 'user')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: userInput }],
          step: currentStep,
        }),
      })

      const data = await response.json()
      addMessage(data.response, 'assistant')

      // Process response based on current step
      if (currentStep === 'welcome') {
        setCurrentStep('problem-framing')
      } else if (currentStep === 'problem-framing') {
        // Extract problem one-liner from response
        const problemMatch = data.response.match(/The core problem is (.+?)\./)
        if (problemMatch) {
          setProblemOneLiner(problemMatch[1])
          setCurrentStep('mvp-generation')
        }
      }
    } catch (error) {
      console.error('Chat error:', error)
      addMessage('Sorry, I encountered an error. Please try again.', 'assistant')
    } finally {
      setIsLoading(false)
      setUserInput('')
    }
  }

  const handleAction = (action: string) => {
    switch (action) {
      case 'generate-mvps':
        generateMVPs()
        break
      case 'breakdown-pain-points':
        breakdownPainPoints()
        break
      case 'get-scope':
        getScope()
        break
      case 'pay':
        handlePayment()
        break
    }
  }

  const generateMVPs = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: `Generate MVPs for: ${problemOneLiner}` }],
          step: 'mvp-generation',
        }),
      })

      const data = await response.json()
      const mvps = JSON.parse(data.response)
      setMvpIdeas(mvps)
      setCurrentStep('pain-points')
      addMessage('Here are 3 MVP ideas for your problem:', 'assistant')
    } catch (error) {
      console.error('MVP generation error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const breakdownPainPoints = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: `Break down pain points for: ${problemOneLiner}` }],
          step: 'pain-points',
        }),
      })

      const data = await response.json()
      const points = JSON.parse(data.response)
      setPainPoints(points)
      setCurrentStep('launch-blueprint')
      addMessage('Here\'s the MECE breakdown of pain points:', 'assistant')
    } catch (error) {
      console.error('Pain points breakdown error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getScope = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: `Create launch blueprint for: ${problemOneLiner}` }],
          step: 'launch-blueprint',
        }),
      })

      const data = await response.json()
      const blueprint = JSON.parse(data.response)
      setLaunchBlueprint(blueprint)

      // Get risks
      const riskResponse = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: `Identify risks for: ${problemOneLiner}` }],
          step: 'risks',
        }),
      })

      const riskData = await riskResponse.json()
      const riskList = JSON.parse(riskData.response)
      setRisks(riskList)

      setCurrentStep('payment')
      addMessage('Here\'s your complete scope! Ready to get the full detailed version?', 'assistant')
    } catch (error) {
      console.error('Scope generation error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handlePayment = async () => {
    // Mock payment for demo
    setCurrentStep('complete')
    addMessage('Payment successful! Here\'s your complete scope:', 'assistant')

    // Save scope to database
    if (sessionId) {
      try {
        await fetch('/api/scopes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId,
            problemOneLiner,
            mvpIdeas,
            painPoints,
            launchBlueprint,
            risks,
          }),
        })
      } catch (error) {
        console.error('Failed to save scope:', error)
      }
    }
  }

  const renderWelcome = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-lg">
      <FrameHeader
        title="ConceptCraftr"
        subtitle="From 'lfg' to launch: Scope your MVP in minutes."
      />
      <InteractiveCard className="w-full max-w-md">
        <div className="space-y-md">
          {messages.map((message) => (
            <ChatBubble key={message.id} variant={message.variant}>
              {message.content}
            </ChatBubble>
          ))}
          <div className="flex space-x-sm">
            <TextInput
              placeholder="Describe your problem..."
              value={userInput}
              onChange={setUserInput}
              className="flex-1"
            />
            <Button
              onClick={handleUserInput}
              disabled={isLoading}
            >
              {isLoading ? '...' : 'Send'}
            </Button>
          </div>
        </div>
      </InteractiveCard>
    </div>
  )

  const renderMVPSelection = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-lg">
      <FrameHeader title="Choose Your MVP" />
      <div className="space-y-md w-full max-w-md">
        {mvpIdeas.map((mvp, index) => (
          <InteractiveCard key={index}>
            <h3 className="font-semibold mb-sm">{mvp.title}</h3>
            <p className="text-sm text-text-muted mb-sm">{mvp.description}</p>
            <p className="text-xs text-primary">Revenue: {mvp.revenueModel}</p>
          </InteractiveCard>
        ))}
        <Button onClick={() => handleAction('breakdown-pain-points')} className="w-full">
          Breakdown Pain Points
        </Button>
      </div>
    </div>
  )

  const renderPainPoints = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-lg">
      <FrameHeader title="Pain Point Analysis" />
      <div className="space-y-md w-full max-w-md">
        {Object.entries(painPoints).map(([category, points]) => (
          <InteractiveCard key={category}>
            <h3 className="font-semibold mb-sm">{category}</h3>
            {points.map((point, index) => (
              <div key={index} className="mb-sm last:mb-0">
                <p className="text-sm">{point.description}</p>
                <div className="flex justify-between text-xs text-text-muted mt-xs">
                  <span>Frequency: {point.frequency}</span>
                  <span>WTP: {point.willingnessToPay}</span>
                </div>
              </div>
            ))}
          </InteractiveCard>
        ))}
        <Button onClick={() => handleAction('get-scope')} className="w-full">
          Get Full Scope
        </Button>
      </div>
    </div>
  )

  const renderPayment = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-lg">
      <FrameHeader title="Complete Your Scope" />
      <InteractiveCard className="w-full max-w-md">
        <div className="text-center">
          <p className="mb-md">Get your detailed scope with launch blueprint and risk analysis.</p>
          <p className="text-lg font-bold text-primary mb-lg">$2.99</p>
          <Button onClick={() => handleAction('pay')} className="w-full">
            Pay with Base
          </Button>
        </div>
      </InteractiveCard>
    </div>
  )

  const renderComplete = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-lg">
      <FrameHeader title="Your Scope is Ready!" />
      <InteractiveCard className="w-full max-w-md">
        <div className="space-y-md">
          <div>
            <h3 className="font-semibold mb-sm">Problem</h3>
            <p className="text-sm">{problemOneLiner}</p>
          </div>

          {launchBlueprint && (
            <div>
              <h3 className="font-semibold mb-sm">Launch Blueprint</h3>
              <p className="text-sm mb-sm">Focus: {launchBlueprint.focusAreas.join(', ')}</p>
              <p className="text-sm">Acquisition: {launchBlueprint.acquisitionStrategy}</p>
            </div>
          )}

          <div>
            <h3 className="font-semibold mb-sm">Risks to Validate</h3>
            {risks.map((risk, index) => (
              <div key={index} className="mb-sm last:mb-0">
                <p className="text-sm font-medium">{risk.assumption}</p>
                <p className="text-xs text-text-muted">{risk.validationStep}</p>
              </div>
            ))}
          </div>
        </div>
      </InteractiveCard>
    </div>
  )

  switch (currentStep) {
    case 'welcome':
    case 'problem-framing':
      return renderWelcome()
    case 'mvp-generation':
    case 'pain-points':
      return renderMVPSelection()
    case 'launch-blueprint':
      return renderPainPoints()
    case 'risks':
    case 'payment':
      return renderPayment()
    case 'complete':
      return renderComplete()
    default:
      return renderWelcome()
  }
}

