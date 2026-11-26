"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import { MessageCircle, X } from "lucide-react"
import { track } from "@/lib/analytics"
import { cn } from "@/lib/utils"

// The chat panel is only downloaded the first time a visitor opens it.
const ChatWindow = dynamic(() => import("@/components/chat/chat-window"), { ssr: false })

const NUDGE_KEY = "chat-nudge-dismissed"
const NUDGE_DELAY_MS = 20_000

/** Floating assistant button (bottom-right). Set NEXT_PUBLIC_CHAT_ENABLED=false to hide it. */
export function ChatLauncher() {
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [nudge, setNudge] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  // One-time hint bubble, shown once per visitor.
  useEffect(() => {
    let dismissed = false
    try {
      dismissed = localStorage.getItem(NUDGE_KEY) === "1"
    } catch {
      // ignore
    }
    if (dismissed) return
    const id = setTimeout(() => setNudge(true), NUDGE_DELAY_MS)
    return () => clearTimeout(id)
  }, [])

  const dismissNudge = () => {
    setNudge(false)
    try {
      localStorage.setItem(NUDGE_KEY, "1")
    } catch {
      // ignore
    }
  }

  const toggle = () => {
    dismissNudge()
    if (!open) track("chat_opened")
    setLoaded(true)
    setOpen((o) => !o)
  }

  const close = useCallback(() => {
    setOpen(false)
    buttonRef.current?.focus() // return focus to where the visitor was
  }, [])

  if (process.env.NEXT_PUBLIC_CHAT_ENABLED === "false") return null

  return (
    <>
      {loaded && <ChatWindow open={open} onClose={close} />}

      {nudge && !open && (
        <div className="fixed bottom-40 right-4 z-50 max-w-[240px] rounded-2xl border border-border bg-card p-3 pr-8 text-sm text-foreground shadow-xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 sm:bottom-24 sm:right-6">
          Have a project in mind? Ask me anything about services, pricing or past work.
          <button
            type="button"
            onClick={dismissNudge}
            aria-label="Dismiss"
            className="absolute right-2 top-2 rounded p-1 text-muted-foreground hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
        aria-expanded={open}
        className={cn(
          // Sits above the mobile "Start a Project" bar on phones.
          "fixed bottom-20 right-4 z-[61] flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/50 sm:bottom-6 sm:right-6",
          open && "max-sm:hidden",
        )}
      >
        {open ? <X className="h-6 w-6" aria-hidden="true" /> : <MessageCircle className="h-6 w-6" aria-hidden="true" />}
      </button>
    </>
  )
}
