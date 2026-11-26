import Anthropic from "@anthropic-ai/sdk"
import { buildSystemPrompt } from "@/lib/chat/system-prompt"
import { rateLimit } from "@/lib/chat/rate-limit"
import { MAX_CHARS, MAX_MESSAGES, STREAM_ERROR_MARKER, type ChatTurn } from "@/lib/chat/protocol"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const MODEL = process.env.CHAT_MODEL || "claude-opus-5-5"
/** Models that support the server-side refusal fallback (`fallbacks: "default"`). */
const FALLBACK_MODELS = new Set(["claude-opus-5-5", "claude-sonnet-5-5", "claude-fable-5-2"])

// Built once per server instance. It never changes between requests, so it is prompt-cached.
const SYSTEM_PROMPT = buildSystemPrompt()

/**
 * Validates the request body: alternating user/assistant turns of bounded size,
 * ending with the visitor's message. Returns null for anything else.
 */
function parseMessages(body: unknown): ChatTurn[] | null {
  const raw = (body as { messages?: unknown } | null)?.messages
  if (!Array.isArray(raw) || raw.length === 0) return null

  const turns: ChatTurn[] = []
  for (const item of raw.slice(-MAX_MESSAGES)) {
    const { role, content } = (item ?? {}) as Partial<ChatTurn>
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null
    const text = content.trim()
    if (!text || text.length > MAX_CHARS) return null
    if (turns.length > 0 && turns[turns.length - 1].role === role) return null
    turns.push({ role, content: text })
  }

  // After trimming to the last MAX_MESSAGES the history may start with an assistant turn.
  if (turns[0].role === "assistant") turns.shift()
  return turns.length > 0 && turns[turns.length - 1].role === "user" ? turns : null
}

const json = (status: number, data: Record<string, unknown>, headers: Record<string, string> = {}) =>
  Response.json(data, { status, headers })

export async function POST(req: Request) {
  // Only this site may use the endpoint (blocks other sites from spending the API budget).
  const origin = req.headers.get("origin")
  if (origin && new URL(origin).host !== req.headers.get("host")) return json(403, { error: "forbidden" })

  if (!process.env.ANTHROPIC_API_KEY) return json(503, { error: "unavailable" })

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  const limit = rateLimit(ip)
  if (!limit.ok) return json(429, { error: "rate_limited" }, { "Retry-After": String(limit.retryAfterSeconds) })

  const messages = parseMessages(await req.json().catch(() => null))
  if (!messages) return json(400, { error: "invalid_request" })

  const client = new Anthropic()
  const encoder = new TextEncoder()

  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sentText = false
      try {
        const stream = client.beta.messages.stream({
          model: MODEL,
          max_tokens: 2048, // short chat replies; thinking tokens count toward this too
          output_config: { effort: "low" }, // conversational answers don't need deep reasoning
          system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
          messages,
          // On a safety decline, the API retries on a suitable fallback model inside the same call.
          ...(FALLBACK_MODELS.has(MODEL) && {
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default" as const,
          }),
        })

        req.signal.addEventListener("abort", () => stream.abort())

        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            sentText = true
            controller.enqueue(encoder.encode(event.delta.text))
          }
        }

        const final = await stream.finalMessage()
        if (final.stop_reason === "refusal" && !sentText) controller.enqueue(encoder.encode(STREAM_ERROR_MARKER))
      } catch (error) {
        if (!req.signal.aborted) {
          if (error instanceof Anthropic.APIError) console.error(`[chat] API error ${error.status}: ${error.message}`)
          else console.error("[chat] stream failed", error)
          controller.enqueue(encoder.encode(STREAM_ERROR_MARKER))
        }
      } finally {
        controller.close()
      }
    },
  })

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  })
}
