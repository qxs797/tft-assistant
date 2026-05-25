import { useMemo, useState, useEffect } from 'react'
import { Card, Tag, Tooltip, Radio, Empty, Spin } from 'antd'
import { useGameStore } from '@/stores/gameStore'
import { getRecommendations, getBaseItemsList } from '@/services/equipmentService'
import type { EquipmentRecommendation } from '@/types/equipment'

type FilterMode = 'all' | 'attack' | 'defense' | 'magic' | 'utility'

export default function EquipmentPanel() {
  const baseItems = useGameStore((s) => s.baseItems)
  const toggleBaseItem = useGameStore((s) => s.toggleBaseItem)
  const [filterMode, setFilterMode] = useState<FilterMode>('all')
  const [recommendations, setRecommendations] = useState<EquipmentRecommendation[]>([])
  const [loading, setLoading] = useState(false)

  const allBaseItems = useMemo(() => getBaseItemsList(), [])

  useEffect(() => {
    if (baseItems.length === 0) {
      setRecommendations([])
      return
    }
    setLoading(true)
    getRecommendations(baseItems)
      .then(setRecommendations)
      .finally(() => setLoading(false))
  }, [baseItems])

  const filtered = useMemo(() => {
    if (filterMode === 'all') return recommendations
    return recommendations.filter((r) => r.equipment.category === filterMode)
  }, [recommendations, filterMode])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* 基础装备选择 */}
      <div>
        <div className="section-title">选择已有散件</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {allBaseItems.map((item) => (
            <Tooltip key={item.id} title={item.name}>
              <div
                onClick={() => toggleBaseItem(item.id)}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 8,
                  border: baseItems.includes(item.id)
                    ? '2px solid #4299e1'
                    : '1px solid rgba(255,255,255,0.1)',
                  background: baseItems.includes(item.id)
                    ? 'rgba(66,153,225,0.15)'
                    : 'rgba(255,255,255,0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  fontSize: 10,
                  color: '#a0aec0',
                }}
              >
                <span style={{ fontSize: 18 }}>{getCategoryIcon(item.category)}</span>
                <span style={{ marginTop: 2 }}>{item.name.slice(0, 2)}</span>
              </div>
            </Tooltip>
          ))}
        </div>
      </div>

      {/* 过滤器 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span className="section-title" style={{ marginBottom: 0 }}>倾向：</span>
        <Radio.Group
          size="small"
          value={filterMode}
          onChange={(e) => setFilterMode(e.target.value)}
          buttonStyle="solid"
        >
          <Radio.Button value="all">全部</Radio.Button>
          <Radio.Button value="attack">攻击</Radio.Button>
          <Radio.Button value="defense">防御</Radio.Button>
          <Radio.Button value="magic">法术</Radio.Button>
        </Radio.Group>
      </div>

      {/* 推荐列表 */}
      <div>
        <div className="section-title">推荐合成方案（{filtered.length}）</div>
        {loading ? (
          <div style={{ textAlign: 'center', padding: 40 }}><Spin /></div>
        ) : filtered.length === 0 ? (
          <Empty
            description={baseItems.length === 0 ? '请先选择已有散件' : '没有可合成的装备'}
            style={{ marginTop: 40 }}
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        ) : (
          filtered.map((rec) => (
            <div key={rec.equipment.id} className={`item-card priority-${rec.priority}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 20 }}>{getCategoryIcon(rec.equipment.category)}</span>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: 14 }}>{rec.equipment.name}</div>
                    <div style={{ fontSize: 11, color: '#718096' }}>
                      {rec.equipment.components.map(getComponentName).join(' + ')}
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <Tag color={rec.priority === 'high' ? 'red' : rec.priority === 'medium' ? 'orange' : 'blue'}>
                    {rec.priority === 'high' ? '高优' : rec.priority === 'medium' ? '中优' : '低优'}
                  </Tag>
                </div>
              </div>
              <Tooltip title={rec.equipment.description}>
                <div className="stat-row" style={{ marginTop: 8 }}>
                  <span>均排 <span className="stat-value">{rec.stats.avgPlacement.toFixed(1)}</span></span>
                  <span>前四 <span className="stat-value">{rec.stats.top4Rate}%</span></span>
                  <span>登顶 <span className="stat-value">{rec.stats.winRate}%</span></span>
                </div>
              </Tooltip>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    attack: '⚔️',
    defense: '🛡️',
    magic: '🔮',
    utility: '✨',
  }
  return icons[category] ?? '📦'
}

function getComponentName(id: string): string {
  const names: Record<string, string> = {
    bf_sword: '大剑',
    recurve_bow: '反曲弓',
    needlessly_large_rod: '大棒',
    tear_of_the_goddess: '眼泪',
    chain_vest: '锁子甲',
    negatron_cloak: '斗篷',
    giants_belt: '腰带',
    sparring_gloves: '拳套',
    spatula: '铲子',
  }
  return names[id] ?? id
}
