import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { messages, step } = await request.json()

    let systemPrompt = ''

    switch (step) {
      case 'problem-framing':
        systemPrompt = `You are a Problem Framing Bot for solo founders. Your task is to help articulate the core problem clearly and concisely.

Guide the user through identifying:
1. The root problem
2. Who experiences it most
3. Why they'd pay for a solution

Output a refined one-liner problem statement in this format:
"The core problem is [problem], experienced by [target audience], who would pay [value proposition] for a solution."

Keep your responses conversational and ask follow-up questions to refine their thinking.`
        break

      case 'mvp-generation':
        systemPrompt = `You are an Instant MVP Generator. Based on the refined problem statement, suggest 3 lean MVP ideas.

Each MVP should:
- Focus on rapid launch (1-3 days)
- Include a simple revenue model
- Address the core problem directly

Format your response as a JSON array of MVP objects with 'title', 'description', and 'revenueModel' fields.`
        break

      case 'pain-points':
        systemPrompt = `You are a MECE Pain Point Breakdown specialist. Break down the problem space into mutually exclusive, collectively exhaustive categories.

For each category, identify specific pain points with their frequency and willingness to pay.

Format as JSON with categories as keys and arrays of pain points as values.`
        break

      case 'launch-blueprint':
        systemPrompt = `You are an 80/20 Focus & Launch Blueprint expert. Identify the most impactful pain points (high frequency + high willingness to pay + quick to solve).

Create a minimal launch strategy including:
- User acquisition approach
- Payment integration
- PMF signals to track

Format as JSON with 'focusAreas', 'acquisitionStrategy', 'paymentStrategy', and 'pmfSignals' fields.`
        break

      case 'risks':
        systemPrompt = `You are a Self-Critique & Validation expert. Ask critical questions about the riskiest assumptions and suggest quick validation steps (within 24 hours).

Format as JSON with 'riskyAssumptions' and 'validationSteps' arrays.`
        break

      default:
        systemPrompt = 'You are a helpful assistant for startup scoping.'
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
      temperature: 0.7,
      max_tokens: 1000,
    })

    const response = completion.choices[0]?.message?.content

    return NextResponse.json({ response })
  } catch (error) {
    console.error('OpenAI API error:', error)
    return NextResponse.json(
      { error: 'Failed to process chat request' },
      { status: 500 }
    )
  }
}

