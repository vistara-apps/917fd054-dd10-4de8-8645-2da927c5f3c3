import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const {
      sessionId,
      problemOneLiner,
      mvpIdeas,
      painPoints,
      launchBlueprint,
      risks,
    } = await request.json()

    const scope = await prisma.scope.create({
      data: {
        sessionId,
        problemOneLiner,
        mvpIdeas: JSON.stringify(mvpIdeas),
        painPoints: JSON.stringify(painPoints),
        launchBlueprint: JSON.stringify(launchBlueprint),
        risks: JSON.stringify(risks),
      },
    })

    return NextResponse.json({ scopeId: scope.id })
  } catch (error) {
    console.error('Scope creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create scope' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const scopeId = searchParams.get('scopeId')

    if (!scopeId) {
      return NextResponse.json({ error: 'Scope ID required' }, { status: 400 })
    }

    const scope = await prisma.scope.findUnique({
      where: { id: scopeId },
    })

    if (!scope) {
      return NextResponse.json({ error: 'Scope not found' }, { status: 404 })
    }

    return NextResponse.json({
      scope: {
        ...scope,
        mvpIdeas: JSON.parse(scope.mvpIdeas),
        painPoints: JSON.parse(scope.painPoints),
        launchBlueprint: JSON.parse(scope.launchBlueprint),
        risks: JSON.parse(scope.risks),
      },
    })
  } catch (error) {
    console.error('Scope fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch scope' },
      { status: 500 }
    )
  }
}

