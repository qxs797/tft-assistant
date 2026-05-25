import { describe, it, expect } from 'vitest'
import { getAdvice } from '@/services/economyService'
import type { EconomyState } from '@/types/game'

describe('economyService', () => {
  const baseState: EconomyState = {
    gold: 0,
    level: 1,
    exp: 0,
    health: 100,
    streak: 0,
    stage: 'early',
  }

  it('should recommend all-in when health is critical', () => {
    const advice = getAdvice({ ...baseState, gold: 30, level: 6, health: 15, stage: 'mid' })
    expect(advice.action).toBe('allin')
    expect(advice.priority).toBe('critical')
  })

  it('should recommend D when health is low with gold', () => {
    const advice = getAdvice({ ...baseState, gold: 30, level: 6, health: 35, stage: 'mid' })
    expect(advice.action).toBe('roll')
  })

  it('should recommend save when gold is high', () => {
    const advice = getAdvice({ ...baseState, gold: 50, level: 6, health: 80, stage: 'mid' })
    expect(advice.action).toBe('slowroll')
  })

  it('should recommend save in early stage', () => {
    const advice = getAdvice({ ...baseState, gold: 20, level: 4, health: 90, stage: 'early' })
    expect(advice.action).toBe('save')
  })

  it('should recommend levelup in late stage', () => {
    const advice = getAdvice({ ...baseState, gold: 40, level: 7, health: 60, stage: 'late' })
    expect(advice.action).toBe('levelup')
  })

  it('should recommend roll on losing streak with gold', () => {
    const advice = getAdvice({ ...baseState, gold: 30, level: 6, health: 70, streak: -3, stage: 'mid' })
    expect(advice.action).toBe('roll')
  })
})
