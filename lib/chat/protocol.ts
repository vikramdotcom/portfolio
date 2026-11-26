/** Shared between the /api/chat route and the browser. */

export type ChatRole = "user" | "assistant"
export interface ChatTurn {
  role: ChatRole
  content: string
}

/** Appended to the stream when a reply fails, so the client can show an offline answer instead. */
export const STREAM_ERROR_MARKER = "\n[[error]]"

/** sessionStorage key + window event used to pre-fill the contact form from the chat. */
export const CHAT_PREFILL_KEY = "chat-prefill"

export const MAX_MESSAGES = 20
export const MAX_CHARS = 2000
