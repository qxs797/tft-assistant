import { describe, it, expect } from 'vitest'
import { getBaseItems, getCompletedItems, getTeams, getRunes, getChampions, getChampionById, getDataVersion } from '@/utils/dataLoader'

describe('dataLoader', () => {
  it('should load base items', () => {
    const items = getBaseItems()
    expect(items.length).toBeGreaterThan(0)
    expect(items[0]).toHaveProperty('id')
    expect(items[0]).toHaveProperty('name')
    expect(items[0]).toHaveProperty('category')
  })

  it('should load completed items', () => {
    const items = getCompletedItems()
    expect(items.length).toBeGreaterThan(0)
    expect(items[0]).toHaveProperty('id')
    expect(items[0]).toHaveProperty('components')
    expect(items[0].components.length).toBe(2)
  })

  it('should load teams', () => {
    const teams = getTeams()
    expect(teams.length).toBeGreaterThan(0)
    expect(teams[0]).toHaveProperty('id')
    expect(teams[0]).toHaveProperty('champions')
    expect(teams[0]).toHaveProperty('tier')
  })

  it('should load runes', () => {
    const runes = getRunes()
    expect(runes.length).toBeGreaterThan(0)
    expect(runes[0]).toHaveProperty('id')
    expect(runes[0]).toHaveProperty('tier')
    expect(runes[0]).toHaveProperty('relatedTraits')
  })

  it('should load champions', () => {
    const champions = getChampions()
    expect(champions.length).toBeGreaterThan(0)
    expect(champions[0]).toHaveProperty('id')
    expect(champions[0]).toHaveProperty('name')
    expect(champions[0]).toHaveProperty('cost')
    expect(champions[0]).toHaveProperty('traits')
  })

  it('should find champion by id', () => {
    const ahri = getChampionById('ahri')
    expect(ahri).toBeDefined()
    expect(ahri!.name).toBe('阿狸')
    expect(ahri!.cost).toBe(4)
    expect(ahri!.traits).toContain('arcane')
  })

  it('should return undefined for unknown champion', () => {
    const unknown = getChampionById('unknown_champion')
    expect(unknown).toBeUndefined()
  })

  it('should return data version', () => {
    const version = getDataVersion()
    expect(version).toBeTruthy()
    expect(typeof version).toBe('string')
  })

  it('should have valid synthesis recipes', () => {
    const baseItems = getBaseItems()
    const completedItems = getCompletedItems()
    const baseIds = baseItems.map((i) => i.id)

    for (const item of completedItems) {
      expect(item.components.length).toBe(2)
      expect(baseIds).toContain(item.components[0])
      expect(baseIds).toContain(item.components[1])
    }
  })

  it('should have valid team positions', () => {
    const teams = getTeams()
    for (const team of teams) {
      for (const champ of team.champions) {
        expect(champ.position.row).toBeGreaterThanOrEqual(0)
        expect(champ.position.row).toBeLessThan(4)
        expect(champ.position.col).toBeGreaterThanOrEqual(0)
        expect(champ.position.col).toBeLessThan(7)
      }
    }
  })
})
