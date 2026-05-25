export type Locale = 'zh-CN' | 'en-US'

const translations: Record<Locale, Record<string, string>> = {
  'zh-CN': {
    'app.title': 'TFT 智能助手',
    'app.version': '云顶之弈智能助手 v1.0.0',
    'app.dataVersion': '数据版本',

    'nav.equipment': '装备推荐',
    'nav.team': '阵容推荐',
    'nav.rune': '符文推荐',
    'nav.economy': '经济决策',
    'nav.settings': '设置',

    'equipment.selectBase': '选择已有散件',
    'equipment.filter': '倾向',
    'equipment.filter.all': '全部',
    'equipment.filter.attack': '攻击',
    'equipment.filter.defense': '防御',
    'equipment.filter.magic': '法术',
    'equipment.recommend': '推荐合成方案',
    'equipment.noItems': '请先选择已有散件',
    'equipment.noCraftable': '没有可合成的装备',
    'equipment.priority.high': '高优',
    'equipment.priority.medium': '中优',
    'equipment.priority.low': '低优',

    'team.recommend': '推荐阵容',
    'team.basedOn': '基于 {count} 个已有英雄',
    'team.position': '站位',
    'team.missingChampions': '需要追的英雄',
    'team.missingItems': '建议选秀拿',
    'team.pivot': '当前阵容匹配度过低，建议尽早转型到更高匹配度的阵容',
    'team.noData': '暂无阵容数据',

    'rune.recommend': '符文推荐（按协同度排序）',
    'rune.noData': '暂无可用符文',
    'rune.score': '综合评分',
    'rune.synergy': '与当前羁绊 {traits} 高度协同',
    'rune.suggest': '推荐搭配 {traits} 羁绊使用',

    'economy.levelup': '升人口',
    'economy.roll': 'D牌',
    'economy.save': '存钱',
    'economy.slowroll': '慢D',
    'economy.allin': 'All-in',
    'economy.stage': '游戏阶段',
    'economy.stage.early': '前期 (1-3)',
    'economy.stage.mid': '中期 (4-5)',
    'economy.stage.late': '后期 (6+)',
    'economy.gold': '金币',
    'economy.level': '等级',
    'economy.health': '血量',
    'economy.streak': '连胜/败',
    'economy.streak.win': '连胜',
    'economy.streak.lose': '连败',
    'economy.tip': '拖动滑块调整当前状态，系统会自动给出运营建议',

    'settings.window': '窗口设置',
    'settings.opacity': '窗口透明度',
    'settings.data': '数据设置',
    'settings.dataSource': '数据源',
    'settings.dataSource.auto': '自动（MetaTFT + Tactics.tools）',
    'settings.dataSource.metatft': 'MetaTFT',
    'settings.dataSource.tactics': 'Tactics.tools',
    'settings.metric': '胜率指标偏好',
    'settings.metric.avgPlacement': '平均排名',
    'settings.metric.top4Rate': '前四率',
    'settings.metric.winRate': '登顶率',
    'settings.features': '功能开关',
    'settings.screenshot': '截图识别（F2）',
    'settings.autoFill': '自动填充推荐',
    'settings.actions': '快捷操作',
    'settings.takeScreenshot': '截图识别',
    'settings.reset': '重置数据',

    'floating.expand': '双击展开完整面板',
    'floating.screenshot': 'F2 截图识别',
    'floating.openPanel': '双击打开面板选择散件',
    'floating.noRecommend': '暂无推荐',

    'onboarding.welcome': '欢迎使用 TFT 智能助手',
    'onboarding.step1': '第一步：选择数据源',
    'onboarding.step2': '第二步：设置窗口透明度',
    'onboarding.step3': '第三步：了解快捷键',
    'onboarding.step4': '第四步：选择语言',
    'onboarding.step5': '第五步：开始使用',
    'onboarding.skip': '跳过',
    'onboarding.next': '下一步',
    'onboarding.finish': '开始使用',
    'onboarding.f2Hint': 'F2：截图识别游戏状态',
    'onboarding.doubleClickHint': '双击悬浮窗：展开/收起面板',
  },
  'en-US': {
    'app.title': 'TFT Assistant',
    'app.version': 'TFT Assistant v1.0.0',
    'app.dataVersion': 'Data Version',

    'nav.equipment': 'Items',
    'nav.team': 'Comps',
    'nav.rune': 'Augments',
    'nav.economy': 'Economy',
    'nav.settings': 'Settings',

    'equipment.selectBase': 'Select Owned Components',
    'equipment.filter': 'Filter',
    'equipment.filter.all': 'All',
    'equipment.filter.attack': 'Attack',
    'equipment.filter.defense': 'Defense',
    'equipment.filter.magic': 'Magic',
    'equipment.recommend': 'Recommended Items',
    'equipment.noItems': 'Select components first',
    'equipment.noCraftable': 'No craftable items',
    'equipment.priority.high': 'High',
    'equipment.priority.medium': 'Med',
    'equipment.priority.low': 'Low',

    'team.recommend': 'Recommended Comps',
    'team.basedOn': 'Based on {count} owned champions',
    'team.position': 'Positioning',
    'team.missingChampions': 'Champions Needed',
    'team.missingItems': 'Target Items',
    'team.pivot': 'Low match rate - consider pivoting',
    'team.noData': 'No comp data',

    'rune.recommend': 'Augment Recommendations',
    'rune.noData': 'No augments available',
    'rune.score': 'Score',
    'rune.synergy': 'Synergizes with {traits}',
    'rune.suggest': 'Best with {traits} trait',

    'economy.levelup': 'Level Up',
    'economy.roll': 'Roll',
    'economy.save': 'Save',
    'economy.slowroll': 'Slow Roll',
    'economy.allin': 'All-in',
    'economy.stage': 'Stage',
    'economy.stage.early': 'Early (1-3)',
    'economy.stage.mid': 'Mid (4-5)',
    'economy.stage.late': 'Late (6+)',
    'economy.gold': 'Gold',
    'economy.level': 'Level',
    'economy.health': 'Health',
    'economy.streak': 'Streak',
    'economy.streak.win': 'Win',
    'economy.streak.lose': 'Loss',
    'economy.tip': 'Adjust sliders to get economy advice',

    'settings.window': 'Window',
    'settings.opacity': 'Opacity',
    'settings.data': 'Data',
    'settings.dataSource': 'Data Source',
    'settings.dataSource.auto': 'Auto (MetaTFT + Tactics.tools)',
    'settings.dataSource.metatft': 'MetaTFT',
    'settings.dataSource.tactics': 'Tactics.tools',
    'settings.metric': 'Preferred Metric',
    'settings.metric.avgPlacement': 'Avg Placement',
    'settings.metric.top4Rate': 'Top 4 Rate',
    'settings.metric.winRate': 'Win Rate',
    'settings.features': 'Features',
    'settings.screenshot': 'Screenshot (F2)',
    'settings.autoFill': 'Auto Fill',
    'settings.actions': 'Quick Actions',
    'settings.takeScreenshot': 'Screenshot',
    'settings.reset': 'Reset Data',

    'floating.expand': 'Double-click to expand',
    'floating.screenshot': 'F2 to screenshot',
    'floating.openPanel': 'Double-click to select items',
    'floating.noRecommend': 'No recommendations',

    'onboarding.welcome': 'Welcome to TFT Assistant',
    'onboarding.step1': 'Step 1: Choose Data Source',
    'onboarding.step2': 'Step 2: Set Opacity',
    'onboarding.step3': 'Step 3: Learn Shortcuts',
    'onboarding.step4': 'Step 4: Choose Language',
    'onboarding.step5': 'Step 5: Get Started',
    'onboarding.skip': 'Skip',
    'onboarding.next': 'Next',
    'onboarding.finish': 'Get Started',
    'onboarding.f2Hint': 'F2: Screenshot game state',
    'onboarding.doubleClickHint': 'Double-click widget: Expand/collapse',
  },
}

let currentLocale: Locale = 'zh-CN'

export function setLocale(locale: Locale): void {
  currentLocale = locale
  localStorage.setItem('tft-locale', locale)
}

export function getLocale(): Locale {
  return currentLocale
}

export function initLocale(): void {
  const saved = localStorage.getItem('tft-locale') as Locale | null
  if (saved && translations[saved]) {
    currentLocale = saved
  }
}

export function t(key: string, params?: Record<string, string | number>): string {
  let text = translations[currentLocale]?.[key] ?? translations['zh-CN']?.[key] ?? key
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      text = text.replace(`{${k}}`, String(v))
    })
  }
  return text
}
