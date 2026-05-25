import { describe, it, expect, beforeEach, vi } from 'vitest'

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: vi.fn((key: string) => store[key] ?? null),
    setItem: vi.fn((key: string, value: string) => { store[key] = value }),
    clear: vi.fn(() => { store = {} }),
  }
})()

vi.stubGlobal('localStorage', localStorageMock)

// Import after mocking
const { t, setLocale, getLocale } = await import('@/utils/i18n')

describe('i18n', () => {
  beforeEach(() => {
    localStorageMock.clear()
    setLocale('zh-CN')
  })

  it('should return Chinese text by default', () => {
    expect(t('app.title')).toBe('TFT 智能助手')
  })

  it('should return English text after locale change', () => {
    setLocale('en-US')
    expect(t('app.title')).toBe('TFT Assistant')
  })

  it('should return key for missing translation', () => {
    expect(t('nonexistent.key')).toBe('nonexistent.key')
  })

  it('should handle parameters', () => {
    const text = t('team.basedOn', { count: 5 })
    expect(text).toContain('5')
  })

  it('should return current locale', () => {
    expect(getLocale()).toBe('zh-CN')
    setLocale('en-US')
    expect(getLocale()).toBe('en-US')
  })
})
