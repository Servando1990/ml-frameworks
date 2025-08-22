'use client'

import { useState } from 'react'
import { ChatInterface, ExtractedMetrics } from '@/components/chat/ChatInterface'
import { TimelineVisualization } from '@/components/visualization/TimelineVisualization'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { MessageCircle, BarChart3 } from 'lucide-react'

export default function ChatPage() {
  const [extractedMetrics, setExtractedMetrics] = useState<ExtractedMetrics | null>(null)
  const [showAnalysis, setShowAnalysis] = useState(false)

  const handleMetricsExtracted = (metrics: ExtractedMetrics) => {
    setExtractedMetrics(metrics)
    setShowAnalysis(true)
  }

  const resetConversation = () => {
    setExtractedMetrics(null)
    setShowAnalysis(false)
    window.location.reload() // Simple reset - in production, we'd reset state properly
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold">Business Prioritization</h1>
              <p className="text-sm text-muted-foreground">
                Describe your business problem in plain English
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant={showAnalysis ? "outline" : "default"}
                size="sm"
                onClick={() => setShowAnalysis(false)}
                disabled={!extractedMetrics}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Chat
              </Button>
              <Button 
                variant={showAnalysis ? "default" : "outline"}
                size="sm"
                onClick={() => setShowAnalysis(true)}
                disabled={!extractedMetrics}
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Analysis
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Chat Interface */}
          <div className={showAnalysis && extractedMetrics ? "hidden lg:block" : ""}>
            <ChatInterface onMetricsExtracted={handleMetricsExtracted} />
          </div>

          {/* Analysis Results */}
          <div className={!showAnalysis ? "hidden lg:block" : ""}>
            <TimelineVisualization metrics={extractedMetrics} />
          </div>
        </div>

        {/* Mobile Toggle Info */}
        <div className="lg:hidden mt-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center text-sm text-muted-foreground">
                {extractedMetrics ? (
                  <>Use the Chat/Analysis buttons above to switch views</>
                ) : (
                  <>Start the conversation to see your AI prioritization analysis</>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        {extractedMetrics && (
          <div className="mt-8 text-center">
            <Button onClick={resetConversation} variant="outline">
              Start New Analysis
            </Button>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t bg-card/50 mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-muted-foreground">
            <p>
              AI Prioritization Framework - Transforming business problems into actionable priorities
            </p>
            <p className="mt-2">
              Built with Next.js, Tailwind CSS, and shadcn/ui
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}