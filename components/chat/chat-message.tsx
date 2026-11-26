"use client"

import { ArrowRight, Bot, ExternalLink, Send } from "lucide-react"
import { parseActions, type ChatAction } from "@/lib/chat/actions"
import { cn } from "@/lib/utils"
import type { ChatMessage as Message } from "@/hooks/use-chat"
import { Emphasis } from "@/components/shared/emphasis"

/**
 * Renders the small markdown subset the assistant is told to use: **bold** and "- " lists.
 * Text is rendered as React nodes (never as HTML), so model output can't inject markup.
 */
function FormattedText({ text }: { text: string }) {
  const blocks: { type: "p" | "ul"; lines: string[] }[] = []
  for (const line of text.split("\n")) {
    const trimmed = line.trim()
    if (!trimmed) continue
    const isItem = /^[-*•]\s+/.test(trimmed)
    const content = trimmed.replace(/^[-*•]\s+/, "")
    const last = blocks[blocks.length - 1]
    if (isItem && last?.type === "ul") last.lines.push(content)
    else blocks.push({ type: isItem ? "ul" : "p", lines: [content] })
  }

  return (
    <div className="space-y-2">
      {blocks.map((block, i) =>
        block.type === "ul" ? (
          <ul key={i} className="list-disc space-y-1 pl-5">
            {block.lines.map((line, j) => (
              <li key={j}>
                <Emphasis text={line} className="font-semibold" />
              </li>
            ))}
          </ul>
        ) : (
          <p key={i}>
            <Emphasis text={block.lines[0]} className="font-semibold" />
          </p>
        ),
      )}
    </div>
  )
}

interface ChatMessageProps {
  message: Message
  isStreaming: boolean
  onAction: (action: ChatAction) => void
}

export function ChatMessage({ message, isStreaming, onAction }: ChatMessageProps) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-primary-foreground">
          {message.content}
        </p>
      </div>
    )
  }

  const { text, actions } = parseActions(message.content)
  const thinking = isStreaming && !text

  return (
    <div className="flex gap-2">
      <span
        className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-brand"
        aria-hidden="true"
      >
        <Bot className="h-4 w-4" />
      </span>
      <div className="min-w-0 max-w-[85%] space-y-2">
        <div className="rounded-2xl rounded-bl-md border border-border bg-card px-4 py-2.5 text-sm leading-relaxed text-foreground">
          {thinking ? (
            <span className="flex gap-1 py-1" aria-label="Assistant is typing">
              {[0, 150, 300].map((delay) => (
                <span
                  key={delay}
                  className="h-2 w-2 rounded-full bg-muted-foreground motion-safe:animate-bounce"
                  style={{ animationDelay: `${delay}ms` }}
                />
              ))}
            </span>
          ) : (
            <FormattedText text={text} />
          )}
        </div>

        {!isStreaming && actions.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {actions.map((action) => (
              <button
                key={`${action.type}-${action.label}`}
                type="button"
                onClick={() => onAction(action)}
                className={cn(
                  "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  action.type === "contact"
                    ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border-primary/40 text-brand hover:bg-primary/10",
                )}
              >
                {action.label}
                {action.type === "contact" && <Send className="h-3.5 w-3.5" aria-hidden="true" />}
                {action.type === "navigate" && <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
                {action.type === "link" && <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
