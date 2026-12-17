import { describe, expect, it } from 'vitest'
import { shareLinks } from '@/components/share-buttons'

const URL_ = 'https://marketplacebeta.com/news/art_abc'
const TEXT = 'Amazon fees & you: what changes?'

describe('share links', () => {
  const links = shareLinks(URL_, TEXT)

  it('covers the major networks plus email', () => {
    expect(links.map(l => l.id)).toEqual(['x', 'linkedin', 'facebook', 'reddit', 'threads', 'bluesky', 'whatsapp', 'email'])
  })

  it('tags every shared URL with its own utm_source', () => {
    for (const l of links) {
      expect(decodeURIComponent(l.href), l.id).toContain(`${URL_}?utm_source=${l.id}`)
    }
  })

  it('encodes the share text so ampersands and question marks cannot break the URL', () => {
    for (const l of links) expect(l.href, l.id).not.toContain('fees & you')
  })

  it('makes no API call: every link is a plain share intent or mailto', () => {
    for (const l of links) expect(l.href, l.id).toMatch(/^(https:\/\/(twitter\.com|www\.linkedin\.com|www\.facebook\.com|www\.reddit\.com|www\.threads\.net|bsky\.app|wa\.me)\/|mailto:)/)
  })
})
