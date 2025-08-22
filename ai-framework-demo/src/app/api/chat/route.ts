import { NextRequest, NextResponse } from 'next/server'
import { processConversation } from '@/lib/ai-agent'

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory } = await request.json()

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required and must be a string' },
        { status: 400 }
      )
    }

    // Process conversation with AI agent
    const agentResponse = await processConversation(message, conversationHistory || [])

    return NextResponse.json({
      message: agentResponse.message,
      extractedMetrics: agentResponse.extractedMetrics,
      conversationComplete: agentResponse.conversationComplete,
      nextQuestions: agentResponse.nextQuestions
    })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { 
        message: "I apologize, but I'm having trouble processing your request right now. Could you please try again?",
        extractedMetrics: null,
        conversationComplete: false
      },
      { status: 500 }
    )
  }
}