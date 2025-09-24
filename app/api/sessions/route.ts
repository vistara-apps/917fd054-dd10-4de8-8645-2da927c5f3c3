import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const { farcasterId } = await request.json()

    // Get or create user
    let user = await prisma.user.findUnique({
      where: { farcasterId },
    })

    if (!user) {
      user = await prisma.user.create({
        data: { farcasterId },
      })
    }

    // Create new session
    const session = await prisma.session.create({
      data: {
        userId: user.id,
        context: JSON.stringify({}),
        completedSteps: JSON.stringify([]),
      },
    })

    return NextResponse.json({ sessionId: session.id })
  } catch (error) {
    console.error('Session creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create session' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const sessionId = searchParams.get('sessionId')

    if (!sessionId) {
      return NextResponse.json({ error: 'Session ID required' }, { status: 400 })
    }

    const session = await prisma.session.findUnique({
      where: { id: sessionId },
      include: { scopes: true },
    })

    if (!session) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 })
    }

    return NextResponse.json({
      session: {
        ...session,
        context: JSON.parse(session.context),
        completedSteps: JSON.parse(session.completedSteps),
      },
    })
  } catch (error) {
    console.error('Session fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch session' },
      { status: 500 }
    )
  }
}

