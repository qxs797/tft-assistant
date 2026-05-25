import type { EconomyState, EconomyAdvice } from '@/types/game'

export function getAdvice(economy: EconomyState): EconomyAdvice {
  const { gold, level, health, streak, stage } = economy

  // 危急：血量极低
  if (health <= 20) {
    return {
      action: 'allin',
      icon: '🔴',
      text: '血线危险！All-in 搜卡',
      detail: '血量已低于20，必须立刻花光金币找到关键卡保命',
      priority: 'critical',
    }
  }

  // 血量较低 + 有金币可D
  if (health <= 40 && gold >= 10) {
    return {
      action: 'roll',
      icon: '🟡',
      text: '血线告急，D牌找关键卡',
      detail: `当前血量${health}，建议花${Math.min(gold, 30)}金币刷新商店搜核心英雄`,
      priority: 'critical',
    }
  }

  // 连败止损
  if (streak <= -3 && gold >= 20) {
    return {
      action: 'roll',
      icon: '🟡',
      text: '连败止损，适度D牌',
      detail: `已连败${Math.abs(streak)}场，建议花部分金币提升阵容强度止损`,
      priority: 'normal',
    }
  }

  // 高金币 + 血量健康 → 慢D
  if (gold >= 50 && health > 60) {
    return {
      action: 'slowroll',
      icon: '🟢',
      text: '经济健康，慢D搜卡',
      detail: '保持50金以上，每回合花利息(5金)搜卡，同时吃满利息',
      priority: 'info',
    }
  }

  // 连胜维持
  if (streak >= 3) {
    return {
      action: 'levelup',
      icon: '🟢',
      text: '连胜中，升级维持优势',
      detail: `已连胜${streak}场，建议升级人口保持连胜节奏`,
      priority: 'normal',
    }
  }

  // 后期升人口
  if (stage === 'late' && level < 8 && gold >= 40) {
    return {
      action: 'levelup',
      icon: '🟡',
      text: '后期阶段，升人口',
      detail: `当前${level}级，建议花金币升级到8人口以搜索高费核心卡`,
      priority: 'normal',
    }
  }

  // 前期存钱
  if (stage === 'early' && gold < 50) {
    const target = gold < 10 ? 10 : gold < 30 ? 30 : 50
    return {
      action: 'save',
      icon: '🟢',
      text: `存钱到${target}金`,
      detail: '前期优先攒经济吃利息，不要轻易刷新商店',
      priority: 'info',
    }
  }

  // 中期过渡
  if (stage === 'mid' && gold < 50) {
    return {
      action: 'save',
      icon: '🟢',
      text: '继续存钱吃利息',
      detail: '保持经济健康，攒到50金后开始慢D',
      priority: 'info',
    }
  }

  // 默认建议
  return {
    action: 'save',
    icon: '🟢',
    text: '维持当前经济节奏',
    detail: '当前状态稳定，继续保持经济运营',
    priority: 'info',
  }
}
