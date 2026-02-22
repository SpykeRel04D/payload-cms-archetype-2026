import type { Description } from 'payload'
import { describe, expect, it } from 'vitest'

import { mergeDescriptions } from '@/Shared/application/MergeDescriptions'

describe('mergeDescriptions', () => {
  it('merges descriptions with default separator (space)', () => {
    const descs: Description[] = [
      { en: 'Hello', es: 'Hola' },
      { en: 'World', es: 'Mundo' },
    ]

    const merged = mergeDescriptions(descs)
    expect(merged).toEqual({
      en: 'Hello World',
      es: 'Hola Mundo',
    })
  })

  it('merges descriptions with a custom separator', () => {
    const descs: Description[] = [
      { en: 'Hello', fr: 'Bonjour' },
      { en: 'World', fr: 'Monde' },
    ]

    const merged = mergeDescriptions(descs, ', ')
    expect(merged).toEqual({
      en: 'Hello, World',
      fr: 'Bonjour, Monde',
    })
  })

  it('handles descriptions with different keys', () => {
    const descs: Description[] = [{ en: 'Hello' }, { es: 'Mundo' }, { fr: 'Monde' }]

    const merged = mergeDescriptions(descs)
    expect(merged).toEqual({
      en: 'Hello',
      es: 'Mundo',
      fr: 'Monde',
    })
  })

  it('returns empty object if descriptions array is empty', () => {
    const merged = mergeDescriptions([])
    expect(merged).toEqual({})
  })
})
