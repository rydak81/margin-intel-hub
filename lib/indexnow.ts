/** IndexNow key rules: 8 to 128 characters, letters, digits and dashes only. */
export function validIndexNowKey(key: string | undefined | null): key is string {
  return typeof key === 'string' && /^[A-Za-z0-9-]{8,128}$/.test(key)
}

/**
 * Public IndexNow key. The file public/<key>.txt serves this exact value.
 * INDEXNOW_KEY in the environment overrides it when the override is valid.
 */
export const INDEXNOW_KEY = '77bc8d4436038768eb5aa0451e6528b7'

export function resolveIndexNowKey(env: NodeJS.ProcessEnv = process.env): string {
  const override = env.INDEXNOW_KEY?.trim()
  if (validIndexNowKey(override)) return override
  return INDEXNOW_KEY
}

/** Canonical key file for the committed key. An env override is served by /indexnow-key.txt. */
export function indexNowKeyLocation(host: string, key: string = INDEXNOW_KEY): string {
  if (key === INDEXNOW_KEY) return `https://${host}/${INDEXNOW_KEY}.txt`
  return `https://${host}/indexnow-key.txt`
}
