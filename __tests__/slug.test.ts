import { describe, it, expect } from 'vitest'
import { generateSlug } from '@/lib/slug'

describe('generateSlug', () => {
  it('lowercases and replaces spaces with hyphens', () => {
    expect(generateSlug('Hello World')).toBe('hello-world')
  })

  it('removes special characters', () => {
    expect(generateSlug('Hello, World!')).toBe('hello-world')
  })

  it('collapses multiple spaces into one hyphen', () => {
    expect(generateSlug('Hello   World')).toBe('hello-world')
  })

  it('trims leading and trailing spaces', () => {
    expect(generateSlug('  hello world  ')).toBe('hello-world')
  })

  it('collapses multiple hyphens', () => {
    expect(generateSlug('Hello--World')).toBe('hello-world')
  })

  it('truncates to 80 characters', () => {
    const long = 'a'.repeat(100)
    expect(generateSlug(long).length).toBeLessThanOrEqual(80)
  })

  it('returns empty string for empty input', () => {
    expect(generateSlug('')).toBe('')
  })
})
