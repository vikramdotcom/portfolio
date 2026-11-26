/**
 * Simple in-memory sliding-window rate limiter.
 *
 * Good enough for one server instance and local development. On Vercel each serverless
 * instance has its own memory, so for production traffic swap this for a shared store
 * (e.g. Upstash Redis with @upstash/ratelimit) behind the same function signature.
 */
const WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const MAX_REQUESTS = 20 // per IP per window

const hits = new Map<string, number[]>()

export function rateLimit(key: string): { ok: boolean; retryAfterSeconds: number } {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS)

  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent)
    return { ok: false, retryAfterSeconds: Math.ceil((WINDOW_MS - (now - recent[0])) / 1000) }
  }

  recent.push(now)
  hits.set(key, recent)

  // Keep memory bounded: occasionally drop idle keys.
  if (hits.size > 5000) {
    for (const [k, times] of hits) if (now - times[times.length - 1] > WINDOW_MS) hits.delete(k)
  }

  return { ok: true, retryAfterSeconds: 0 }
}
