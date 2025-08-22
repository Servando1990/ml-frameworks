'use client'

import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { MessageBubble } from './MessageBubble'
import { ChatInput } from './ChatInput'
import { TypingIndicator } from './TypingIndicator'
import { conversationStorage, ConversationData } from '@/lib/conversation-storage'

export interface Message {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
}

export interface ExtractedMetrics {
  impact: number
  effort: number
  confidence: number
  reasoning: string
  priorityScore: number
  quadrant: string
}

export interface ChatInterfaceProps {
  onMetricsExtracted?: (metrics: ExtractedMetrics) => void
}

export function ChatInterface({ onMetricsExtracted }: ChatInterfaceProps) {
  const [conversationId] = useState(() => conversationStorage.createConversationId())
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hi! I'm your AI Prioritization Agent. I'll help you evaluate and prioritize your business initiatives by having a natural conversation.\n\nJust describe any business problem or opportunity you're considering. For example:\n• \"We spend too much time on manual data entry\"\n• \"Customer support is overwhelmed with tickets\"\n• \"Our sales forecasting is unreliable\"\n\nWhat business challenge would you like to explore?",
      role: 'assistant',
      timestamp: new Date(),
    }
  ])
  const [isTyping, setIsTyping] = useState(false)
  const [conversationComplete, setConversationComplete] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]')
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
      }
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      role: 'user',
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setIsTyping(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: content, 
          conversationHistory: messages.map(msg => ({
            role: msg.role,
            content: msg.content
          }))
        }),
      })

      const data = await response.json()
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.message,
        role: 'assistant',
        timestamp: new Date(),
      }

      setMessages(prev => [...prev, assistantMessage])
      setConversationComplete(data.conversationComplete)

      // If metrics were extracted, notify parent component and save conversation
      if (data.extractedMetrics) {
        onMetricsExtracted?.(data.extractedMetrics)
        
        // Save conversation to local storage
        const conversationData: ConversationData = {
          id: conversationId,
          messages: [...messages, userMessage, assistantMessage],
          extractedMetrics: data.extractedMetrics,
          createdAt: new Date(),
          updatedAt: new Date()
        }
        conversationStorage.saveConversation(conversationData)
      }

    } catch (error) {
      console.error('Failed to send message:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "I'm sorry, I'm having trouble processing your message right now. Could you please try again?",
        role: 'assistant',
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
    }
  }

  return (
    <div className="flex h-full max-h-[600px] flex-col">
      <Card className="flex h-full flex-col">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            AI Prioritization Agent
            {conversationComplete && (
              <div className="ml-auto text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">
                Analysis Complete
              </div>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex h-full flex-col p-0">
          {/* Messages */}
          <ScrollArea ref={scrollAreaRef} className="flex-1 px-6">
            <div className="space-y-4 pb-4">
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
              {isTyping && <TypingIndicator />}
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="border-t p-4">
            <ChatInput onSend={handleSendMessage} disabled={isTyping} />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}