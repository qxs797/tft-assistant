import { useMemo, useState, useEffect } from 'react'
import { useGameStore } from '@/stores/gameStore'
import { useUIStore } from '@/stores/uiStore'
import { getRecommendations } from '@/services/equipmentService'
import { matchTeams } from '@/services/teamService'
import { getAdvice } from '@/services/economyService'
import type { EquipmentRecommendation } from '@/types/equipment'

export default function FloatingWidget() {
  const toggleExpand = useUIStore((s) => s.toggleExpand)
  const baseItems = useGameStore((s) => s.baseItems)
  const ownedChampions = useGameStore((s) => s.ownedChampions)
  const completedItems = useGameStore((s) => s.completedItems)
  const economy = useGameStore((s) => s.economy)
  const stage = useGameStore((s) => s.stage)

  const allItems = useMemo(() => [...baseItems, ...completedItems], [baseItems, completedItems])

  const [topEquipment, setTopEquipment] = useState<EquipmentRecommendation[]>([])

  useEffect(() => {
    if (baseItems.length === 0) {
      setTopEquipment([])
      return
    }
    getRecommendations(baseItems).then((recs) => setTopEquipment(recs.slice(0, 3)))
  }, [baseItems])

  const topTeam = useMemo(() => matchTeams(ownedChampions, allItems)[0], [ownedChampions, allItems])
  const advice = useMemo(() => getAdvice({ ...economy, stage }), [economy, stage])

  return (
    <div className="floating-widget" onDoubleClick={toggleExpand}>
      {/* 标题栏 */}
      <div className="title-bar">
        <h3>TFT 智能助手</h3>
        <div className="title-bar-actions">
          <button onClick={() => window.electronAPI.minimize()}>─</button>
          <button onClick={() => window.electronAPI.close()}>✕</button>
        </div>
      </div>

      {/* 内容区 */}
      <div className="content-area" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* 经济建议 */}
        <div style={{
          padding: '10px 12px',
          background: advice.priority === 'critical'
            ? 'rgba(245, 34, 45, 0.1)'
            : advice.priority === 'normal'
            ? 'rgba(250, 173, 20, 0.1)'
            : 'rgba(82, 196, 26, 0.1)',
          borderRadius: 8,
          border: `1px solid ${
            advice.priority === 'critical' ? 'rgba(245, 34, 45, 0.15)' :
            advice.priority === 'normal' ? 'rgba(250, 173, 20, 0.15)' :
            'rgba(82, 196, 26, 0.15)'
          }`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 18 }}>{advice.icon}</span>
            <span style={{ fontSize: 12, fontWeight: 500 }}>{advice.text}</span>
          </div>
        </div>

        {/* 装备推荐 */}
        <div>
          <div className="section-title">装备推荐</div>
          {topEquipment.length === 0 ? (
            <div style={{ fontSize: 11, color: '#718096' }}>双击打开面板选择散件</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {topEquipment.map((rec) => (
                <div key={rec.equipment.id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '6px 8px',
                  background: 'rgba(255,255,255,0.04)',
                  borderRadius: 6,
                  borderLeft: `3px solid ${
                    rec.priority === 'high' ? '#f56565' :
                    rec.priority === 'medium' ? '#ed8936' : '#4299e1'
                  }`,
                }}>
                  <span style={{ fontSize: 12, fontWeight: 500 }}>{rec.equipment.name}</span>
                  <span style={{ fontSize: 11, color: '#a0aec0' }}>
                    前四 {rec.stats.top4Rate}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 阵容推荐 */}
        <div>
          <div className="section-title">阵容推荐</div>
          {topTeam ? (
            <div style={{
              padding: '8px 10px',
              background: 'rgba(255,255,255,0.04)',
              borderRadius: 6,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span className={`tier-badge tier-${topTeam.team.tier}`} style={{ fontSize: 10 }}>
                  {topTeam.team.tier}
                </span>
                <span style={{ fontSize: 12, fontWeight: 500 }}>{topTeam.team.name}</span>
              </div>
              <div style={{ fontSize: 11, color: '#a0aec0' }}>
                匹配度 {topTeam.matchScore}% · 均排 {topTeam.team.avgPlacement.toFixed(1)}
              </div>
            </div>
          ) : (
            <div style={{ fontSize: 11, color: '#718096' }}>暂无推荐</div>
          )}
        </div>
      </div>

      {/* 底部提示 */}
      <div style={{
        padding: '8px 12px',
        textAlign: 'center',
        fontSize: 10,
        color: '#4a5568',
        borderTop: '1px solid rgba(255,255,255,0.04)',
      }}>
        双击展开完整面板 · F2 截图识别
      </div>
    </div>
  )
}
