// 海克斯符文
export interface Rune {
  id: string
  name: string
  description: string
  tier: 1 | 2 | 3 // 阶段
  icon: string
  relatedTraits: string[] // 关联的羁绊
}

// 符文统计数据
export interface RuneStats {
  runeId: string
  avgPlacement: number
  pickRate: number
  top4Rate: number
  winRate: number
  highEloWinRate: number // 高分段胜率
}

// 符文推荐结果
export interface RuneRecommendation {
  rune: Rune
  stats: RuneStats
  score: number
  synergyNote?: string // 与当前阵容的协同说明
}
