/**
 * JSON for a `<script type="application/ld+json">` body.
 * `<` is escaped so a value cannot close the script tag (`</script>`).
 */
export function jsonLdScriptJson(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
