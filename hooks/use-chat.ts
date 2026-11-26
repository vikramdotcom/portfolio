"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { MAX_CHARS, STREAM_ERROR_MARKER, type ChatRole } from "@/lib/chat/protocol"
import { fallbackAnswer } from "@/lib/chat/quick-replies"

export interface ChatMessage {
  id: string
  role: ChatRole
  /** Raw text, including any [[action]] tags (parsed when rendered). */
  content: string
}

const STORAGE_KEY = "portfolio-chat"
const newId = () => Math.random().toString(36).slice(2)

function load(): ChatMessage[] {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "[]") as ChatMessage[]
  } catch {
    return []
  }
}

/**
 * Chat state + streaming. Talks to /api/chat and falls back to pre-written answers
 * when the AI is unavailable (no API key, rate limit, network or model error).
 * The conversation is kept in sessionStorage so it survives page navigation.
 */
export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isStreaming, setIsStreaming] = useState(false)
  const [offline, setOffline] = useState(false)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => setMessages(load()), [])
  useEffect(() => {
    if (isStreaming) return // save once the reply is complete
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
    } catch {
      // Storage can be unavailable (private mode); the chat still works for this page.
    }
  }, [messages, isStreaming])

  useEffect(() => () => abortRef.current?.abort(), [])

  const setReply = (id: string, content: string) =>
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, content } : m)))

  const send = useCallback(
    async (input: string) => {
      const text = input.trim().slice(0, MAX_CHARS)
      if (!text || isStreaming) return

      const userMessage: ChatMessage = { id: newId(), role: "user", content: text }
      const reply: ChatMessage = { id: newId(), role: "assistant", content: "" }
      const history = [...messages, userMessage]
      setMessages([...history, reply])
      setIsStreaming(true)

      const useFallback = () => setReply(reply.id, fallbackAnswer(text))

      try {
        if (offline) return useFallback()

        abortRef.current = new AbortController()
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
          signal: abortRef.current.signal,
        })

        if (!res.ok || !res.body) {
          if (res.status === 503) setOffline(true) // AI not configured: stay offline for this session
          return useFallback()
        }

        const reader = res.body.getReader()
        const decoder = new TextDecoder()
        let content = ""
        for (;;) {
          const { done, value } = await reader.read()
          if (done) break
          content += decoder.decode(value, { stream: true })
          setReply(reply.id, content)
        }

        if (content.includes(STREAM_ERROR_MARKER) || !content.trim()) useFallback()
      } catch (error) {
        if ((error as Error).name !== "AbortError") useFallback()
      } finally {
        setIsStreaming(false)
      }
    },
    [messages, isStreaming, offline],
  )

  const reset = useCallback(() => {
    abortRef.current?.abort()
    setMessages([])
    setIsStreaming(false)
  }, [])

  return { messages, send, reset, isStreaming, offline }
}
