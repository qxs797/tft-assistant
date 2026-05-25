import type { Team, TeamMatchResult } from '@/types/team'
import { getTeams, getChampionById } from '@/utils/dataLoader'

export function matchTeams(ownedChampions: string[], ownedItems: string[]): TeamMatchResult[] {
  const teams = getTeams()

  const results: TeamMatchResult[] = teams.map((team) => {
    const teamChampionIds = team.champions.map((c) => c.championId)
    const matched = teamChampionIds.filter((id) => ownedChampions.includes(id))
    const missing = teamChampionIds.filter((id) => !ownedChampions.includes(id))

    const championScore = (matched.length / teamChampionIds.length) * 100

    const coreMatched = team.coreItems.filter((id) => ownedItems.includes(id))
    const itemScore = team.coreItems.length > 0
      ? (coreMatched.length / team.coreItems.length) * 100
      : 50

    const matchScore = Math.round(championScore * 0.6 + itemScore * 0.4)

    // 按费用排序缺失英雄的优先级（高费优先追）
    const missingChampions = missing.map((championId) => {
      const champData = getChampionById(championId)
      const cost = champData?.cost ?? 2
      return {
        championId,
        priority: (cost >= 4 ? 'high' : cost >= 2 ? 'medium' : 'low') as 'high' | 'medium' | 'low',
      }
    }).sort((a, b) => {
      const order = { high: 0, medium: 1, low: 2 }
      return order[a.priority] - order[b.priority]
    })

    const missingItems = team.coreItems.filter((id) => !ownedItems.includes(id))

    const shouldPivot = matchScore < 30

    return {
      team,
      matchScore,
      ownedChampions: matched,
      missingChampions,
      missingItems,
      shouldPivot,
      pivotReason: shouldPivot ? '当前阵容匹配度过低，建议尽早转型到更高匹配度的阵容' : undefined,
    }
  })

  return results.sort((a, b) => b.matchScore - a.matchScore)
}
