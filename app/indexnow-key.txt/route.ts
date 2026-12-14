import { resolveIndexNowKey } from '@/lib/indexnow'

// Serves the IndexNow key. With no INDEXNOW_KEY env var this is the committed
// key, which is also the body of public/<key>.txt. A valid env value overrides it.
export const dynamic = 'force-dynamic'

export function GET() {
  const key = resolveIndexNowKey()
  return new Response(key, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=300' },
  })
}
