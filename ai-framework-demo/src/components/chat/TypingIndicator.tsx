import { Bot } from 'lucide-react'

export function TypingIndicator() {
  return (
    <div className="flex w-full justify-start">
      <div className="flex max-w-[80%] gap-3">
        {/* Avatar */}
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Bot className="h-4 w-4" />
        </div>

        {/* Typing Animation */}
        <div className="rounded-2xl rounded-bl-md bg-muted px-4 py-3 shadow-sm">
          <div className="flex items-center gap-1">
            <div className="flex gap-1">
              <div className="h-2 w-2 rounded-full bg-muted-foreground opacity-50 animate-bounce [animation-delay:-0.3s]" />
              <div className="h-2 w-2 rounded-full bg-muted-foreground opacity-50 animate-bounce [animation-delay:-0.15s]" />
              <div className="h-2 w-2 rounded-full bg-muted-foreground opacity-50 animate-bounce" />
            </div>
            <span className="ml-2 text-xs text-muted-foreground">AI is thinking...</span>
          </div>
        </div>
      </div>
    </div>
  )
}