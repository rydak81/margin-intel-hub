"use client"

import { useState } from "react"
import { trackResourceEvent } from "@/lib/resource-analytics"

interface ShareButtonsProps {
  /** Absolute canonical URL of the page. */
  url: string
  text: string
  placement: string
  className?: string
}

function withSource(url: string, source: string): string {
  const u = new URL(url)
  u.searchParams.set("utm_source", source)
  return u.toString()
}

/**
 * Plain share-intent links: each opens the network's own composer with the
 * page URL filled in, so sharing makes no API call and costs nothing. Every
 * link carries utm_source so shared traffic is attributed by network.
 */
export function shareLinks(url: string, text: string) {
  const u = (source: string) => encodeURIComponent(withSource(url, source))
  const t = encodeURIComponent(text)
  const withLink = (source: string) => encodeURIComponent(`${text} ${withSource(url, source)}`)
  return [
    { id: "x", label: "X", href: `https://twitter.com/intent/tweet?text=${t}&url=${u("x")}` },
    { id: "linkedin", label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u("linkedin")}` },
    { id: "facebook", label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u("facebook")}` },
    { id: "reddit", label: "Reddit", href: `https://www.reddit.com/submit?url=${u("reddit")}&title=${t}` },
    { id: "threads", label: "Threads", href: `https://www.threads.net/intent/post?text=${withLink("threads")}` },
    { id: "bluesky", label: "Bluesky", href: `https://bsky.app/intent/compose?text=${withLink("bluesky")}` },
    { id: "whatsapp", label: "WhatsApp", href: `https://wa.me/?text=${withLink("whatsapp")}` },
    { id: "email", label: "Email", href: `mailto:?subject=${t}&body=${encodeURIComponent(`${text}\n\n${withSource(url, "email")}`)}` },
  ]
}

export function ShareButtons({ url, text, placement, className = "" }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false)
  const track = (network: string) => trackResourceEvent("share_click", `${placement}:${network}`)

  return (
    <div className={`flex flex-wrap items-center gap-2 text-sm ${className}`} aria-label="Share this page">
      <span className="text-muted-foreground">Share:</span>
      {shareLinks(url, text).map(l => (
        <a key={l.id} href={l.href} target={l.id === "email" ? undefined : "_blank"} rel="noopener noreferrer"
          aria-label={`Share on ${l.label}`} onClick={() => track(l.id)}
          className="rounded-full border border-border px-3 py-1.5 hover:border-sky-400">{l.label}</a>
      ))}
      <button type="button" className="rounded-full border border-border px-3 py-1.5 hover:border-sky-400"
        onClick={async () => {
          track("copy")
          try { await navigator.clipboard.writeText(withSource(url, "share")); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* clipboard blocked */ }
        }}>{copied ? "Link copied" : "Copy link"}</button>
    </div>
  )
}
