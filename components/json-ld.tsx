import { jsonLdScriptJson } from '@/lib/json-ld-script'

/** Server-rendered JSON-LD block. `<` is escaped so data can never close the script tag. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdScriptJson(data) }}
    />
  )
}
