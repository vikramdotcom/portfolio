"use client"

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react"
import { useRouter } from "next/navigation"
import { Bot, RotateCcw, Send, X } from "lucide-react"
import { site } from "@/content/site"
import type { ChatAction } from "@/lib/chat/actions"
import { CHAT_PREFILL_KEY } from "@/lib/chat/protocol"
import { QUICK_REPLIES } from "@/lib/chat/quick-replies"
import { track } from "@/lib/analytics"
import { cn } from "@/lib/utils"
import { useChat } from "@/hooks/use-chat"
import { ChatMessage } from "@/components/chat/chat-message"

const INPUT_LIMIT = 500

interface ChatWindowProps {
  open: boolean
  onClose: () => void
}

/** The assistant panel: full-screen sheet on phones, floating panel on larger screens. */
export default function ChatWindow({ open, onClose }: ChatWindowProps) {
  const { messages, send, reset, isStreaming, offline } = useChat()
  const [input, setInput] = useState("")
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  // Focus the input when opened; close with Escape.
  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onClose])

  // Keep the newest message in view.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }, [messages])

  const submit = (text: string) => {
    if (!text.trim() || isStreaming) return
    send(text)
    setInput("")
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    submit(input)
  }

  const onInputKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      submit(input)
    }
  }

  const goTo = (href: string) => {
    const isMobile = window.matchMedia("(max-width: 639px)").matches
    if (href.startsWith("#")) {
      const el = document.getElementById(href.slice(1))
      if (el) el.scrollIntoView({ behavior: "smooth" })
      else router.push(`/${href}`)
    } else {
      router.push(href)
    }
    if (isMobile) onClose() // the sheet covers the page on phones
  }

  const onAction = (action: ChatAction) => {
    if (action.type === "link") {
      window.open(action.href, "_blank", "noopener,noreferrer")
      return
    }
    if (action.type === "contact") {
      // Hand what the visitor told the assistant to the project-brief form.
      const summary = messages
        .filter((m) => m.role === "user")
        .map((m) => m.content)
        .join("\n\n")
      try {
        sessionStorage.setItem(CHAT_PREFILL_KEY, summary)
      } catch {
        // ignore: the form simply won't be pre-filled
      }
      window.dispatchEvent(new CustomEvent(CHAT_PREFILL_KEY, { detail: summary }))
      track("chat_lead_handoff")
      goTo("#contact")
      return
    }
    goTo(action.href)
  }

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="chat-title"
      className={cn(
        "fixed z-[60] flex flex-col overflow-hidden border-border bg-background shadow-2xl",
        "inset-0 sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[min(600px,calc(100vh-8rem))] sm:w-[390px] sm:rounded-2xl sm:border",
        // Kept mounted while closed so an in-progress reply isn't lost.
        open ? "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4" : "hidden",
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-border bg-card/60 px-4 py-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Bot className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 id="chat-title" className="text-sm font-semibold text-foreground">
            {site.shortName}&apos;s Assistant
          </h2>
          <p className="text-xs text-muted-foreground">
            {offline ? "Quick answers" : "AI assistant · replies instantly"}
          </p>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={reset}
            aria-label="Start a new conversation"
            title="Start over"
            className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close assistant"
          className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Conversation */}
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
        <ChatMessage
          message={{
            id: "welcome",
            role: "assistant",
            content: `Hi! I'm ${site.shortName}'s AI assistant. I can answer questions about ${site.shortName}'s services, pricing, process and past projects, or help you get started on yours. What can I help with?`,
          }}
          isStreaming={false}
          onAction={onAction}
        />

        {messages.map((message, i) => (
          <ChatMessage
            key={message.id}
            message={message}
            isStreaming={isStreaming && i === messages.length - 1}
            onAction={onAction}
          />
        ))}

        {messages.length === 0 && (
          <div className="flex flex-wrap gap-2 pl-9">
            {QUICK_REPLIES.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => submit(question)}
                className="rounded-full border border-border bg-card px-3 py-1.5 text-left text-xs text-foreground/80 transition-colors hover:border-primary/50 hover:text-foreground"
              >
                {question}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={onSubmit} className="border-t border-border bg-card/40 p-3">
        <div className="flex items-end gap-2">
          <label htmlFor="chat-input" className="sr-only">
            Ask a question
          </label>
          <textarea
            id="chat-input"
            ref={inputRef}
            rows={1}
            value={input}
            maxLength={INPUT_LIMIT}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onInputKeyDown}
            placeholder="Ask about services, pricing, projects…"
            className="max-h-32 min-h-11 flex-1 resize-none rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground [field-sizing:content] placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <button
            type="submit"
            disabled={!input.trim() || isStreaming}
            aria-label="Send message"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-2 text-center text-[11px] text-muted-foreground">
          AI answers may be imperfect. For anything important,{" "}
          <a href={`mailto:${site.email}`} className="underline underline-offset-2 hover:text-foreground">
            email {site.shortName}
          </a>
          .
        </p>
      </form>
    </div>
  )
}
