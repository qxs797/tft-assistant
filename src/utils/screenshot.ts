import type { GameStore } from '@/stores/gameStore'

interface RecognitionResult {
  baseItems: string[]
  champions: string[]
  economy: {
    gold: number
    level: number
    health: number
  }
}

// 从截图中识别游戏状态
export async function processScreenshot(dataUrl: string, store: GameStore): Promise<void> {
  try {
    const result = await recognizeGamestate(dataUrl)

    // 更新 store
    if (result.baseItems.length > 0) {
      store.setBaseItems(result.baseItems)
    }
    if (result.champions.length > 0) {
      result.champions.forEach((id) => store.addChampion(id))
    }
    if (result.economy) {
      store.setEconomy(result.economy)
    }
  } catch (error) {
    console.error('Screenshot processing failed:', error)
  }
}

// 图像识别主流程
async function recognizeGamestate(dataUrl: string): Promise<RecognitionResult> {
  const img = await loadImage(dataUrl)
  const canvas = document.createElement('canvas')
  canvas.width = img.width
  canvas.height = img.height
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(img, 0, 0)

  const result: RecognitionResult = {
    baseItems: [],
    champions: [],
    economy: { gold: 0, level: 1, health: 100 },
  }

  // 识别装备栏（屏幕底部区域）
  const equipmentRegion = cropRegion(canvas, 0.3, 0.85, 0.7, 1.0)
  result.baseItems = await recognizeEquipment(equipmentRegion)

  // 识别等级（屏幕左下角）
  const levelRegion = cropRegion(canvas, 0.0, 0.9, 0.1, 1.0)
  result.economy.level = await recognizeLevel(levelRegion)

  // 识别金币（屏幕底部中间）
  const goldRegion = cropRegion(canvas, 0.4, 0.9, 0.6, 1.0)
  result.economy.gold = await recognizeGold(goldRegion)

  return result
}

// 加载图片
function loadImage(dataUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = dataUrl
  })
}

// 裁剪区域
function cropRegion(canvas: CanvasRenderingContext2D['canvas'], x1: number, y1: number, x2: number, y2: number): HTMLCanvasElement {
  const cropCanvas = document.createElement('canvas')
  const x = Math.floor(x1 * canvas.width)
  const y = Math.floor(y1 * canvas.height)
  const w = Math.floor((x2 - x1) * canvas.width)
  const h = Math.floor((y2 - y1) * canvas.height)
  cropCanvas.width = w
  cropCanvas.height = h
  const ctx = cropCanvas.getContext('2d')!
  ctx.drawImage(canvas, x, y, w, h, 0, 0, w, h)
  return cropCanvas
}

// 基于颜色特征识别装备
async function recognizeEquipment(canvas: HTMLCanvasElement): Promise<string[]> {
  const ctx = canvas.getContext('2d')!
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const data = imageData.data

  const items: string[] = []

  // 分析颜色分布，识别常见装备
  // 大剑 (BF Sword) - 深红色调
  if (hasColorRegion(data, canvas.width, canvas.height, [180, 40, 40], 0.05)) {
    items.push('bf_sword')
  }
  // 反曲弓 (Recurve Bow) - 绿色调
  if (hasColorRegion(data, canvas.width, canvas.height, [40, 160, 40], 0.05)) {
    items.push('recurve_bow')
  }
  // 无用大棒 (Needlessly Large Rod) - 紫红色调
  if (hasColorRegion(data, canvas.width, canvas.height, [160, 40, 160], 0.05)) {
    items.push('needlessly_large_rod')
  }
  // 暴风大剑 (Tear of the Goddess) - 蓝色调
  if (hasColorRegion(data, canvas.width, canvas.height, [40, 80, 200], 0.05)) {
    items.push('tear_of_the_goddess')
  }
  // 锁子甲 (Chain Vest) - 银灰色调
  if (hasColorRegion(data, canvas.width, canvas.height, [160, 160, 170], 0.05)) {
    items.push('chain_vest')
  }
  // 负极斗篷 (Negatron Cloak) - 蓝绿色调
  if (hasColorRegion(data, canvas.width, canvas.height, [40, 160, 160], 0.05)) {
    items.push('negatron_cloak')
  }
  // 巨人腰带 (Giant's Belt) - 橙色调
  if (hasColorRegion(data, canvas.width, canvas.height, [200, 120, 40], 0.05)) {
    items.push('giants_belt')
  }
  // 金铲铲 (Spatula) - 金色调
  if (hasColorRegion(data, canvas.width, canvas.height, [220, 180, 40], 0.05)) {
    items.push('spatula')
  }
  // 拳套 (Sparring Gloves) - 棕色调
  if (hasColorRegion(data, canvas.width, canvas.height, [140, 100, 60], 0.05)) {
    items.push('sparring_gloves')
  }

  return items
}

// 检测是否存在特定颜色区域
function hasColorRegion(data: Uint8ClampedArray, width: number, height: number, targetColor: number[], threshold: number): boolean {
  let matchCount = 0
  const totalPixels = width * height

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]

    const distance = Math.sqrt(
      (r - targetColor[0]) ** 2 +
      (g - targetColor[1]) ** 2 +
      (b - targetColor[2]) ** 2
    )

    if (distance < 60) {
      matchCount++
    }
  }

  return (matchCount / totalPixels) > threshold
}

// 识别等级（简化版 - 基于亮度特征）
async function recognizeLevel(canvas: HTMLCanvasElement): Promise<number> {
  // 简化实现：返回默认值
  // 实际应使用 OCR 或模板匹配
  return 1
}

// 识别金币（简化版）
async function recognizeGold(canvas: HTMLCanvasElement): Promise<number> {
  // 简化实现：返回默认值
  // 实际应使用 OCR
  return 0
}
