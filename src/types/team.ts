// 英雄
export interface Champion {
  id: string
  name: string
  cost: 1 | 2 | 3 | 4 | 5
  traits: string[]
  icon: string
}

// 羁绊
export interface Trait {
  id: string
  name: string
  icon: string
  thresholds: number[] // 激活羁绊所需的英雄数量
}

// 站位
export interface Position {
  row: number // 0-3 (前到后)
  col: number // 0-6 (左到右)
}

// 阵容
export interface Team {
  id: string
  name: string
  tier: 'S' | 'A' | 'B'
  champions: {
    championId: string
    position: Position
    items: string[] // 推荐装备 id
  }[]
  traits: {
    traitId: string
    count: number
  }[]
  coreItems: string[] // 核心装备 id
  avgPlacement: number
  top4Rate: number
  winRate: number
  playstyle: string // 玩法描述
}

// 阵容匹配结果
export interface TeamMatchResult {
  team: Team
  matchScore: number // 0-100
  ownedChampions: string[]
  missingChampions: {
    championId: string
    priority: 'high' | 'medium' | 'low'
  }[]
  missingItems: string[]
  shouldPivot: boolean // 是否建议转型
  pivotReason?: string
}
