import { describe, expect, it } from 'vitest'

import { capitalizeFirstLetter, cn, normalizeUrl } from '@/Shared/ui/lib/utils'
import type { Media } from '@/payload-types'

describe('utils', () => {
  describe('cn', () => {
    it('merges class names correctly', () => {
      expect(cn('class1', 'class2')).toBe('class1 class2')
      expect(cn('class1', false && 'class2', 'class3')).toBe('class1 class3')
      expect(cn('p-4', 'p-2')).toBe('p-2') // tailwind-merge merges conflicting classes
    })
  })

  describe('normalizeUrl', () => {
    it('returns string url if media is a string', () => {
      expect(normalizeUrl('https://example.com/image.png')).toBe(
        'https://example.com/image.png',
      )
    })

    it('returns media.url if media is an object with url', () => {
      const media: Media = { url: 'https://example.com/media.png' } as Media
      expect(normalizeUrl(media)).toBe('https://example.com/media.png')
    })

    it('returns empty string if media is null or undefined or has no url', () => {
      expect(normalizeUrl(null)).toBe('')
      expect(normalizeUrl(undefined)).toBe('')
      expect(normalizeUrl({} as Media)).toBe('')
    })
  })

  describe('capitalizeFirstLetter', () => {
    it('capitalizes the first letter and lowercases the rest', () => {
      expect(capitalizeFirstLetter('hello')).toBe('Hello')
      expect(capitalizeFirstLetter('HELLO')).toBe('Hello')
      expect(capitalizeFirstLetter('hElLo')).toBe('Hello')
    })

    it('returns empty string if input is empty', () => {
      expect(capitalizeFirstLetter('')).toBe('')
    })

    it('handles single character strings', () => {
      expect(capitalizeFirstLetter('a')).toBe('A')
      expect(capitalizeFirstLetter('A')).toBe('A')
    })
  })
})
