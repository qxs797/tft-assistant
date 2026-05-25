import type { Rune, RuneRecommendation, RuneStats } from '@/types/rune'
import { getRunes } from '@/utils/dataLoader'
import { fetchRuneStats, type DataSource } from '@/services/dataService'

let cachedStats: Record<string, RuneStats> | null = null

async function getStats(source: DataSource = 'auto'): Promise<Record<string, RuneStats>> {
  if (!cachedStats) {
    cachedStats = await fetchRuneStats(source)
  }
  return cachedStats
}

export function clearStatsCache(): void {
  cachedStats = null
}

export async function getRecommendations(
  availableRunes: string[],
  ownedTraits: string[],
  source: DataSource = 'auto'
): Promise<RuneRecommendation[]> {
  const allRunes = getRunes()
  const stats = await getStats(source)
  const targetRunes = availableRunes.length > 0
    ? allRunes.filter((r) => availableRunes.includes(r.id))
    : allRunes

  return targetRunes
    .map((rune) => {
      const runeStats = stats[rune.id] ?? {
        runeId: rune.id,
        avgPlacement: 4.5,
        pickRate: 10,
        top4Rate: 45,
        winRate: 10,
        highEloWinRate: 12,
      }

      // 羁绊协同打分
      const traitMatch = rune.relatedTraits.filter((t) => ownedTraits.includes(t)).length
      const baseScore = runeStats.top4Rate * 0.5 + runeStats.winRate * 2 + (6 - runeStats.avgPlacement) * 10
      const synergyBonus = traitMatch * 15
      const score = baseScore + synergyBonus

      // 生成协同说明
      let synergyNote: string | undefined
      if (traitMatch > 0) {
        const matchedTraits = rune.relatedTraits.filter((t) => ownedTraits.includes(t))
        synergyNote = `与当前羁绊 ${matchedTraits.join('、')} 高度协同`
      } else if (rune.relatedTraits.length > 0) {
        synergyNote = `推荐搭配 ${rune.relatedTraits.join('、')} 羁绊使用`
      }

      return {
        rune,
        stats: runeStats,
        score: Math.round(score * 10) / 10,
        synergyNote,
      }
    })
    .sort((a, b) => b.score - a.score)
}
