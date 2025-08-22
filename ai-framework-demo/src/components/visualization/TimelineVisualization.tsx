'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ExtractedMetrics } from '../chat/ChatInterface'
import { cn } from '@/lib/utils'
import { Target, Zap, Building2, HelpCircle, TrendingUp, Clock } from 'lucide-react'

interface TimelineVisualizationProps {
  metrics: ExtractedMetrics | null
}

export function TimelineVisualization({ metrics }: TimelineVisualizationProps) {
  if (!metrics) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>AI Analysis Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-12 text-muted-foreground">
            <div className="text-center">
              <Building2 className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>Complete the conversation to see your AI prioritization analysis</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const priorityScore = metrics.priorityScore
  const quadrant = metrics.quadrant
  
  // Determine quadrant styling
  let quadrantColor = "bg-gray-500"
  let quadrantIcon = Building2
  
  if (quadrant === "Quick Wins") {
    quadrantColor = "bg-green-500"
    quadrantIcon = Zap
  } else if (quadrant === "Strategic Projects") {
    quadrantColor = "bg-blue-500"
    quadrantIcon = Target
  } else if (quadrant === "Maybes") {
    quadrantColor = "bg-orange-500"
    quadrantIcon = HelpCircle
  }

  const QuadrantIcon = quadrantIcon

  return (
    <div className="space-y-6">
      {/* Priority Score Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Priority Analysis Results
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Main Score Display */}
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">
                {priorityScore.toFixed(1)}<span className="text-lg text-muted-foreground">/10</span>
              </div>
              <div className={cn(
                "inline-flex items-center gap-2 px-4 py-2 rounded-full text-white font-medium",
                quadrantColor
              )}>
                <QuadrantIcon className="h-4 w-4" />
                {quadrant}
              </div>
            </div>

            {/* Metrics Breakdown */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-primary mb-1">
                  {metrics.impact}<span className="text-sm text-muted-foreground">/10</span>
                </div>
                <div className="text-sm font-medium text-muted-foreground">Impact</div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${metrics.impact * 10}%` }}
                  />
                </div>
              </div>

              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-primary mb-1">
                  {metrics.effort}<span className="text-sm text-muted-foreground">/10</span>
                </div>
                <div className="text-sm font-medium text-muted-foreground">Effort</div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-orange-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${metrics.effort * 10}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Confidence Level */}
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Analysis Confidence</span>
              </div>
              <div className="text-sm font-bold">
                {Math.round(metrics.confidence * 100)}%
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Reasoning */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">AI Reasoning</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {metrics.reasoning}
          </p>
        </CardContent>
      </Card>

      {/* Quadrant Guide */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quadrant Guide</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <div className={cn(
              "p-3 rounded-lg border-2 transition-all",
              quadrant === "Quick Wins" ? "border-green-500 bg-green-50 dark:bg-green-950/30" : "border-border"
            )}>
              <div className="flex items-center gap-2 mb-2">
                <Zap className="h-4 w-4 text-green-600" />
                <span className="font-medium text-green-700 dark:text-green-400">Quick Wins</span>
              </div>
              <p className="text-xs text-muted-foreground">High Impact, Low Effort</p>
            </div>

            <div className={cn(
              "p-3 rounded-lg border-2 transition-all",
              quadrant === "Strategic Projects" ? "border-blue-500 bg-blue-50 dark:bg-blue-950/30" : "border-border"
            )}>
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-4 w-4 text-blue-600" />
                <span className="font-medium text-blue-700 dark:text-blue-400">Strategic Projects</span>
              </div>
              <p className="text-xs text-muted-foreground">High Impact, High Effort</p>
            </div>

            <div className={cn(
              "p-3 rounded-lg border-2 transition-all",
              quadrant === "Fill Ins" ? "border-gray-500 bg-gray-50 dark:bg-gray-950/30" : "border-border"
            )}>
              <div className="flex items-center gap-2 mb-2">
                <Building2 className="h-4 w-4 text-gray-600" />
                <span className="font-medium text-gray-700 dark:text-gray-400">Fill Ins</span>
              </div>
              <p className="text-xs text-muted-foreground">Low Impact, Low Effort</p>
            </div>

            <div className={cn(
              "p-3 rounded-lg border-2 transition-all",
              quadrant === "Maybes" ? "border-orange-500 bg-orange-50 dark:bg-orange-950/30" : "border-border"
            )}>
              <div className="flex items-center gap-2 mb-2">
                <HelpCircle className="h-4 w-4 text-orange-600" />
                <span className="font-medium text-orange-700 dark:text-orange-400">Maybes</span>
              </div>
              <p className="text-xs text-muted-foreground">Low Impact, High Effort</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}