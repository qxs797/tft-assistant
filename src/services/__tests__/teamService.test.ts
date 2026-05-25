import { describe, it, expect } from 'vitest'
import { matchTeams } from '@/services/teamService'

describe('teamService', () => {
  it('should return teams sorted by match score', () => {
    const results = matchTeams(['ahri', 'lissandra', 'syndra'], ['blue_buff'])
    expect(results.length).toBeGreaterThan(0)
    for (let i = 1; i < results.length; i++) {
      expect(results[i - 1].matchScore).toBeGreaterThanOrEqual(results[i].matchScore)
    }
  })

  it('should have high match for team with owned champions', () => {
    const results = matchTeams(
      ['ahri', 'lissandra', 'illaoi', 'sett', 'neeko', 'syndra', 'kogmaw'],
      ['blue_buff', 'rabadons_deathcap', 'sunfire_cape']
    )
    const topTeam = results[0]
    expect(topTeam.matchScore).toBeGreaterThanOrEqual(80)
  })

  it('should detect pivot when match is low', () => {
    const results = matchTeams(['random_champ'], [])
    const lowMatch = results.find((r) => r.matchScore < 30)
    if (lowMatch) {
      expect(lowMatch.shouldPivot).toBe(true)
    }
  })

  it('should list missing champions', () => {
    const results = matchTeams(['ahri'], [])
    const topTeam = results[0]
    expect(topTeam.missingChampions.length).toBeGreaterThan(0)
  })

  it('should list missing items', () => {
    const results = matchTeams(['ahri', 'lissandra', 'illaoi'], [])
    const topTeam = results[0]
    expect(topTeam.missingItems.length).toBeGreaterThan(0)
  })

  it('should assign priority based on champion cost', () => {
    const results = matchTeams(['ahri'], [])
    const topTeam = results[0]
    const highPriority = topTeam.missingChampions.find((c) => c.priority === 'high')
    if (highPriority) {
      expect(['ahri', 'yasuo', 'kayn', 'zed', 'aurelion_sol', 'kayle', 'aphelios', 'jhin']).toContain(highPriority.championId)
    }
  })
})
