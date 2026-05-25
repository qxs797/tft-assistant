import type { BaseEquipment, CompletedEquipment, EquipmentRecommendation, EquipmentStats } from '@/types/equipment'
import { getBaseItems, getCompletedItems } from '@/utils/dataLoader'
import { fetchEquipmentStats, type DataSource } from '@/services/dataService'

let cachedStats: Record<string, EquipmentStats> | null = null

async function getStats(source: DataSource = 'auto'): Promise<Record<string, EquipmentStats>> {
  if (!cachedStats) {
    cachedStats = await fetchEquipmentStats(source)
  }
  return cachedStats
}

export function clearStatsCache(): void {
  cachedStats = null
}

function calculateScore(stats: EquipmentStats): number {
  return stats.top4Rate * 0.5 + stats.winRate * 2 + (6 - stats.avgPlacement) * 10
}

function getPriority(score: number, allScores: number[]): 'high' | 'medium' | 'low' {
  const sorted = [...allScores].sort((a, b) => b - a)
  const top30 = sorted[Math.floor(sorted.length * 0.3)] ?? sorted[0]
  const top60 = sorted[Math.floor(sorted.length * 0.6)] ?? sorted[sorted.length - 1]
  if (score >= top30) return 'high'
  if (score >= top60) return 'medium'
  return 'low'
}

export async function getRecommendations(
  ownedBaseItems: string[],
  source: DataSource = 'auto'
): Promise<EquipmentRecommendation[]> {
  const completedItems = getCompletedItems()
  const stats = await getStats(source)

  // 找出可以用已有散件合成的成装
  const craftable = completedItems.filter((item) => {
    const [a, b] = item.components
    const available = [...ownedBaseItems]
    const idxA = available.indexOf(a)
    if (idxA === -1) return false
    available.splice(idxA, 1)
    return available.includes(b)
  })

  if (craftable.length === 0) return []

  const results: { equipment: CompletedEquipment; stats: EquipmentStats; score: number }[] = craftable.map((item) => {
    const itemStats = stats[item.id] ?? {
      equipmentId: item.id,
      avgPlacement: 4.5,
      top4Rate: 45,
      winRate: 10,
      pickRate: 5,
      sampleSize: 20000,
    }
    return { equipment: item, stats: itemStats, score: calculateScore(itemStats) }
  })

  results.sort((a, b) => b.score - a.score)

  const allScores = results.map((r) => r.score)

  return results.map((r) => ({
    equipment: r.equipment,
    stats: r.stats,
    score: Math.round(r.score * 10) / 10,
    priority: getPriority(r.score, allScores),
  }))
}

export function getBaseItemsList(): BaseEquipment[] {
  return getBaseItems()
}
