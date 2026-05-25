import { useMemo, useState, useEffect } from 'react'
import { Card, Tag, Empty, Spin } from 'antd'
import { useGameStore } from '@/stores/gameStore'
import { getRecommendations } from '@/services/runeService'
import { getChampionById } from '@/utils/dataLoader'
import type { RuneRecommendation } from '@/types/rune'

export default function RunePanel() {
  const availableRunes = useGameStore((s) => s.availableRunes)
  const ownedChampions = useGameStore((s) => s.ownedChampions)
  const [recommendations, setRecommendations] = useState<RuneRecommendation[]>([])
  const [loading, setLoading] = useState(false)

  // 从英雄数据推断羁绊
  const ownedTraits = useMemo(() => {
    const traits: string[] = []
    ownedChampions.forEach((id) => {
      const champ = getChampionById(id)
      if (champ) {
        champ.traits.forEach((t) => {
          if (!traits.includes(t)) traits.push(t)
        })
      }
    })
    return traits
  }, [ownedChampions])

  useEffect(() => {
    setLoading(true)
    getRecommendations(availableRunes, ownedTraits)
      .then(setRecommendations)
      .finally(() => setLoading(false))
  }, [availableRunes, ownedTraits])

  if (loading) {
    return <div style={{ textAlign: 'center', padding: 40 }}><Spin /></div>
  }

  if (recommendations.length === 0) {
    return <Empty description="暂无可用符文" image={Empty.PRESENTED_IMAGE_SIMPLE} />
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="section-title">符文推荐（按协同度排序）</div>

      {recommendations.map((rec) => (
        <div key={rec.rune.id} className="item-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <Tag color={rec.rune.tier === 1 ? 'green' : rec.rune.tier === 2 ? 'blue' : 'purple'}>
                  T{rec.rune.tier}
                </Tag>
                <span style={{ fontWeight: 500, fontSize: 14 }}>{rec.rune.name}</span>
              </div>
              <div style={{ fontSize: 12, color: '#a0aec0', marginBottom: 8 }}>
                {rec.rune.description}
              </div>
              {rec.synergyNote && (
                <div style={{
                  fontSize: 12,
                  color: '#52c41a',
                  background: 'rgba(82, 196, 26, 0.08)',
                  padding: '4px 8px',
                  borderRadius: 4,
                  marginBottom: 8,
                }}>
                  {rec.synergyNote}
                </div>
              )}
            </div>
            <div style={{ textAlign: 'right', minWidth: 100 }}>
              <div style={{ fontSize: 20, fontWeight: 600, color: '#4299e1' }}>
                {rec.score.toFixed(0)}
              </div>
              <div style={{ fontSize: 10, color: '#718096' }}>综合评分</div>
            </div>
          </div>

          <div className="stat-row">
            <span>均排 <span className="stat-value">{rec.stats.avgPlacement.toFixed(1)}</span></span>
            <span>选取 <span className="stat-value">{rec.stats.pickRate}%</span></span>
            <span>前四 <span className="stat-value">{rec.stats.top4Rate}%</span></span>
            <span>高分胜率 <span className="stat-value">{rec.stats.highEloWinRate}%</span></span>
          </div>
        </div>
      ))}
    </div>
  )
}
