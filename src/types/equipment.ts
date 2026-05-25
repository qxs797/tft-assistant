// 基础装备
export interface BaseEquipment {
  id: string
  name: string
  icon: string
  category: 'attack' | 'defense' | 'magic' | 'utility'
}

// 成装
export interface CompletedEquipment {
  id: string
  name: string
  icon: string
  components: [string, string] // 两个基础装备的 id
  description: string
  stats: string
  category: 'attack' | 'defense' | 'magic' | 'utility'
}

// 装备胜率数据
export interface EquipmentStats {
  equipmentId: string
  avgPlacement: number
  top4Rate: number
  winRate: number
  pickRate: number
  sampleSize: number
}

// 装备推荐结果
export interface EquipmentRecommendation {
  equipment: CompletedEquipment
  stats: EquipmentStats
  score: number
  priority: 'high' | 'medium' | 'low'
}
