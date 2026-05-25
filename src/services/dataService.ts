import type { EquipmentStats } from '@/types/equipment'
import type { RuneStats } from '@/types/rune'

const DATA_SOURCES = {
  metatft: 'https://api.metatft.com',
  tactics: 'https://tactics.tools/api',
}

export type DataSource = 'auto' | 'metatft' | 'tactics'

interface CacheEntry<T> {
  data: T
  timestamp: number
}

const CACHE_TTL = 1000 * 60 * 60 // 1 hour
const cache = new Map<string, CacheEntry<unknown>>()

function getCached<T>(key: string): T | null {
  const entry = cache.get(key)
  if (!entry) return null
  if (Date.now() - entry.timestamp > CACHE_TTL) {
    cache.delete(key)
    return null
  }
  return entry.data as T
}

function setCache<T>(key: string, data: T): void {
  cache.set(key, { data, timestamp: Date.now() })
}

// 获取装备胜率数据
export async function fetchEquipmentStats(source: DataSource = 'auto'): Promise<Record<string, EquipmentStats>> {
  const cacheKey = `equipment_stats_${source}`
  const cached = getCached<Record<string, EquipmentStats>>(cacheKey)
  if (cached) return cached

  try {
    const stats = await fetchFromSource<Record<string, EquipmentStats>>(source, '/equipment')
    setCache(cacheKey, stats)
    return stats
  } catch (error) {
    console.warn('Failed to fetch equipment stats, using fallback:', error)
    return getFallbackEquipmentStats()
  }
}

// 获取符文胜率数据
export async function fetchRuneStats(source: DataSource = 'auto'): Promise<Record<string, RuneStats>> {
  const cacheKey = `rune_stats_${source}`
  const cached = getCached<Record<string, RuneStats>>(cacheKey)
  if (cached) return cached

  try {
    const stats = await fetchFromSource<Record<string, RuneStats>>(source, '/runes')
    setCache(cacheKey, stats)
    return stats
  } catch (error) {
    console.warn('Failed to fetch rune stats, using fallback:', error)
    return getFallbackRuneStats()
  }
}

// 获取阵容数据
export async function fetchTeams(source: DataSource = 'auto'): Promise<unknown[]> {
  const cacheKey = `teams_${source}`
  const cached = getCached<unknown[]>(cacheKey)
  if (cached) return cached

  try {
    const teams = await fetchFromSource<unknown[]>(source, '/teams')
    setCache(cacheKey, teams)
    return teams
  } catch (error) {
    console.warn('Failed to fetch teams, using fallback:', error)
    return []
  }
}

// 从数据源获取数据
async function fetchFromSource<T>(source: DataSource, endpoint: string): Promise<T> {
  const sources = source === 'auto'
    ? [DATA_SOURCES.metatft, DATA_SOURCES.tactics]
    : [DATA_SOURCES[source]]

  for (const baseUrl of sources) {
    try {
      const response = await fetch(`${baseUrl}${endpoint}`, {
        headers: { 'Accept': 'application/json' },
        signal: AbortSignal.timeout(5000),
      })
      if (response.ok) {
        return await response.json()
      }
    } catch {
      continue
    }
  }

  throw new Error(`All data sources failed for ${endpoint}`)
}

// 备用装备胜率数据
function getFallbackEquipmentStats(): Record<string, EquipmentStats> {
  return {
    infinity_edge: { equipmentId: 'infinity_edge', avgPlacement: 3.1, top4Rate: 70, winRate: 25, pickRate: 12, sampleSize: 50000 },
    guinsoos_rageblade: { equipmentId: 'guinsoos_rageblade', avgPlacement: 3.3, top4Rate: 67, winRate: 22, pickRate: 15, sampleSize: 52000 },
    hextech_gunblade: { equipmentId: 'hextech_gunblade', avgPlacement: 3.5, top4Rate: 63, winRate: 19, pickRate: 10, sampleSize: 40000 },
    giant_slayer: { equipmentId: 'giant_slayer', avgPlacement: 3.4, top4Rate: 65, winRate: 20, pickRate: 11, sampleSize: 42000 },
    bloodthirster: { equipmentId: 'bloodthirster', avgPlacement: 3.6, top4Rate: 61, winRate: 17, pickRate: 9, sampleSize: 38000 },
    deathblade: { equipmentId: 'deathblade', avgPlacement: 3.2, top4Rate: 68, winRate: 23, pickRate: 13, sampleSize: 48000 },
    rapid_firecannon: { equipmentId: 'rapid_firecannon', avgPlacement: 3.7, top4Rate: 59, winRate: 16, pickRate: 8, sampleSize: 35000 },
    runaans_hurricane: { equipmentId: 'runaans_hurricane', avgPlacement: 3.5, top4Rate: 62, winRate: 18, pickRate: 10, sampleSize: 41000 },
    titans_resolve: { equipmentId: 'titans_resolve', avgPlacement: 3.8, top4Rate: 58, winRate: 15, pickRate: 7, sampleSize: 33000 },
    spear_of_shojin: { equipmentId: 'spear_of_shojin', avgPlacement: 3.3, top4Rate: 66, winRate: 21, pickRate: 14, sampleSize: 46000 },
    statikk_shiv: { equipmentId: 'statikk_shiv', avgPlacement: 3.6, top4Rate: 60, winRate: 17, pickRate: 9, sampleSize: 37000 },
    rabadons_deathcap: { equipmentId: 'rabadons_deathcap', avgPlacement: 3.2, top4Rate: 69, winRate: 24, pickRate: 12, sampleSize: 47000 },
    archangels_staff: { equipmentId: 'archangels_staff', avgPlacement: 3.4, top4Rate: 64, winRate: 19, pickRate: 10, sampleSize: 39000 },
    ionic_spark: { equipmentId: 'ionic_spark', avgPlacement: 3.7, top4Rate: 59, winRate: 16, pickRate: 8, sampleSize: 34000 },
    morellonomicon: { equipmentId: 'morellonomicon', avgPlacement: 3.5, top4Rate: 62, winRate: 18, pickRate: 11, sampleSize: 43000 },
    blue_buff: { equipmentId: 'blue_buff', avgPlacement: 3.3, top4Rate: 67, winRate: 22, pickRate: 13, sampleSize: 45000 },
    frozen_heart: { equipmentId: 'frozen_heart', avgPlacement: 3.9, top4Rate: 55, winRate: 14, pickRate: 7, sampleSize: 30000 },
    redemption: { equipmentId: 'redemption', avgPlacement: 3.8, top4Rate: 57, winRate: 15, pickRate: 8, sampleSize: 32000 },
    sunfire_cape: { equipmentId: 'sunfire_cape', avgPlacement: 3.6, top4Rate: 61, winRate: 17, pickRate: 10, sampleSize: 40000 },
    thornmail: { equipmentId: 'thornmail', avgPlacement: 4.0, top4Rate: 53, winRate: 12, pickRate: 6, sampleSize: 28000 },
    dragons_claw: { equipmentId: 'dragons_claw', avgPlacement: 3.7, top4Rate: 58, winRate: 15, pickRate: 8, sampleSize: 33000 },
    warmogs_armor: { equipmentId: 'warmogs_armor', avgPlacement: 3.9, top4Rate: 55, winRate: 13, pickRate: 7, sampleSize: 29000 },
    edge_of_night: { equipmentId: 'edge_of_night', avgPlacement: 3.8, top4Rate: 56, winRate: 14, pickRate: 7, sampleSize: 31000 },
    thieves_gloves: { equipmentId: 'thieves_gloves', avgPlacement: 4.1, top4Rate: 50, winRate: 11, pickRate: 5, sampleSize: 25000 },
    quicksilver: { equipmentId: 'quicksilver', avgPlacement: 3.6, top4Rate: 60, winRate: 17, pickRate: 9, sampleSize: 36000 },
    hand_of_justice: { equipmentId: 'hand_of_justice', avgPlacement: 3.5, top4Rate: 63, winRate: 19, pickRate: 10, sampleSize: 39000 },
  }
}

// 备用符文胜率数据
function getFallbackRuneStats(): Record<string, RuneStats> {
  return {
    rune_1: { runeId: 'rune_1', avgPlacement: 3.8, pickRate: 25, top4Rate: 56, winRate: 14, highEloWinRate: 16 },
    rune_2: { runeId: 'rune_2', avgPlacement: 3.5, pickRate: 22, top4Rate: 62, winRate: 18, highEloWinRate: 20 },
    rune_3: { runeId: 'rune_3', avgPlacement: 3.4, pickRate: 18, top4Rate: 64, winRate: 20, highEloWinRate: 23 },
    rune_4: { runeId: 'rune_4', avgPlacement: 3.3, pickRate: 20, top4Rate: 66, winRate: 21, highEloWinRate: 24 },
    rune_5: { runeId: 'rune_5', avgPlacement: 3.7, pickRate: 24, top4Rate: 58, winRate: 15, highEloWinRate: 17 },
    rune_6: { runeId: 'rune_6', avgPlacement: 3.6, pickRate: 16, top4Rate: 60, winRate: 17, highEloWinRate: 19 },
    rune_7: { runeId: 'rune_7', avgPlacement: 3.4, pickRate: 15, top4Rate: 65, winRate: 20, highEloWinRate: 22 },
    rune_8: { runeId: 'rune_8', avgPlacement: 4.0, pickRate: 28, top4Rate: 52, winRate: 12, highEloWinRate: 14 },
    rune_9: { runeId: 'rune_9', avgPlacement: 3.9, pickRate: 26, top4Rate: 54, winRate: 13, highEloWinRate: 15 },
    rune_10: { runeId: 'rune_10', avgPlacement: 4.1, pickRate: 12, top4Rate: 50, winRate: 11, highEloWinRate: 13 },
    rune_11: { runeId: 'rune_11', avgPlacement: 3.8, pickRate: 14, top4Rate: 57, winRate: 15, highEloWinRate: 17 },
    rune_12: { runeId: 'rune_12', avgPlacement: 3.6, pickRate: 22, top4Rate: 60, winRate: 17, highEloWinRate: 19 },
    rune_13: { runeId: 'rune_13', avgPlacement: 3.5, pickRate: 13, top4Rate: 63, winRate: 19, highEloWinRate: 21 },
    rune_14: { runeId: 'rune_14', avgPlacement: 3.7, pickRate: 17, top4Rate: 59, winRate: 16, highEloWinRate: 18 },
    rune_15: { runeId: 'rune_15', avgPlacement: 3.9, pickRate: 10, top4Rate: 55, winRate: 14, highEloWinRate: 16 },
  }
}
