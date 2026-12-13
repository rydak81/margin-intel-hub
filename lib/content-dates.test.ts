import { describe, expect, it } from 'vitest'
import { acceptCommitDate, parseShallowBoundaries } from '../scripts/write-content-dates.mjs'

const BOUNDARY = '503b38b14b8f935e98dc275a8e44e58afd38bef4'
const REAL = 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa'

describe('content file dates and shallow clones', () => {
  it('parses the shallow boundary list', () => {
    expect(parseShallowBoundaries(`${BOUNDARY}\n`)).toEqual(new Set([BOUNDARY]))
    expect(parseShallowBoundaries('not-a-sha\n')).toEqual(new Set())
  })

  it('drops a date that comes only from the shallow history boundary', () => {
    const boundaries = parseShallowBoundaries(BOUNDARY)
    expect(acceptCommitDate(BOUNDARY, '2026-12-08', boundaries)).toBeNull()
    expect(acceptCommitDate(BOUNDARY.toUpperCase(), '2026-12-08', boundaries)).toBeNull()
  })

  it('keeps a date when the commit that changed the file is in the fetched history', () => {
    const boundaries = parseShallowBoundaries(BOUNDARY)
    expect(acceptCommitDate(REAL, '2026-10-27', boundaries)).toBe('2026-10-27')
  })

  it('keeps every real date when the clone is not shallow', () => {
    expect(acceptCommitDate(BOUNDARY, '2026-10-27', new Set())).toBe('2026-10-27')
  })

  it('rejects a missing or malformed date', () => {
    expect(acceptCommitDate(REAL, '', new Set())).toBeNull()
    expect(acceptCommitDate(REAL, 'yesterday', new Set())).toBeNull()
    expect(acceptCommitDate(undefined, '2026-10-27', new Set())).toBe('2026-10-27')
  })
})
