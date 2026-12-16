"use client"

import { useState } from "react"
import { Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { trackResourceEvent } from "@/lib/resource-analytics"

const DEFAULT_HEADING = "Get fee and policy changes before they hit your margin"
const DEFAULT_BODY = "The free Daily Marketplace Brief flags fee and policy changes across Amazon, Walmart, TikTok Shop, eBay and Etsy, with the source document."

/**
 * Inline Daily Brief email form.
 *
 * Submit and tracking match the homepage widget in components/home-page-client.tsx:
 * POST /api/subscribe, then record newsletter_signup only after a new signup.
 * `resource` is sent as the subscriber source and as the analytics resource.
 * Fee hub pages pass fee-gate:<path> (for example fee-gate:fees/amazon).
 * This form does not hide or replace any surrounding content.
 */
export function feeGateResource(path: string): string {
  return `fee-gate:${path.trim().replace(/^\/+/, "")}`
}

export function InlineNewsletterSignup({
  resource,
  heading = DEFAULT_HEADING,
  body = DEFAULT_BODY,
  buttonLabel = "Get the free Brief",
  className = "mt-8",
}: {
  resource: string
  heading?: string
  body?: string
  buttonLabel?: string
  className?: string
}) {
  const [email, setEmail] = useState("")
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState<"new" | "already" | null>(null)

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    setError(null)
    const value = email.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Enter a valid email address.")
      return
    }

    setPending(true)
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, source: resource }),
      })
      const payload = await response.json().catch(() => null)
      if (payload?.error === "already_subscribed") {
        setDone("already")
        return
      }
      if (!response.ok) {
        setError(typeof payload?.error === "string" ? payload.error : "Something went wrong. Try again.")
        return
      }
      trackResourceEvent("newsletter_signup", resource)
      setDone("new")
    } catch {
      setError("Network error. Try again.")
    } finally {
      setPending(false)
    }
  }

  return (
    <section className={`rounded-2xl border border-sky-200 bg-sky-50 p-6 dark:border-sky-900 dark:bg-sky-950/40 ${className}`} aria-label="Daily Marketplace Brief">
      <h2 className="text-xl font-bold">{heading}</h2>
      <p className="mt-2 text-muted-foreground">{body}</p>
      {done ? (
        <p className="mt-4 text-sm font-medium text-slate-900 dark:text-white" data-fee-gate={resource}>
          {done === "already" ? "You're already on the list." : "You're in. The Daily Brief will land in your inbox."}
        </p>
      ) : (
        <form data-fee-gate={resource} onSubmit={submit} className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
          <Input
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@company.com"
            aria-label="Email address"
            className="h-11 max-w-sm rounded-xl bg-white dark:bg-slate-950"
          />
          <button type="submit" disabled={pending} className="inline-flex h-11 items-center justify-center rounded-xl bg-sky-600 px-5 font-semibold text-white hover:bg-sky-700 disabled:opacity-60">
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : buttonLabel}
          </button>
        </form>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-rose-600 dark:text-rose-400">{error}</p>}
      {!done && <p className="mt-3 text-xs text-muted-foreground">Unsubscribe anytime.</p>}
    </section>
  )
}
