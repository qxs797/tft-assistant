// 游戏阶段
export type GameStage = 'early' | 'mid' | 'late'

// 经济状态
export interface EconomyState {
  gold: number
  level: number
  exp: number
  health: number
  streak: number // 正数连胜，负数连败
  stage: GameStage
}

// 经济建议
export interface EconomyAdvice {
  action: 'levelup' | 'roll' | 'save' | 'slowroll' | 'allin'
  icon: string
  text: string
  detail: string
  priority: 'critical' | 'normal' | 'info'
}

// 游戏状态（整体）
export interface GameState {
  // 玩家当前拥有的基础装备
  baseItems: string[]
  // 玩家当前已有的英雄
  ownedChampions: string[]
  // 玩家当前已有的成装
  completedItems: string[]
  // 当前可选的海克斯符文
  availableRunes: string[]
  // 经济状态
  economy: EconomyState
  // 当前游戏阶段
  stage: GameStage
}
