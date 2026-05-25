import { useMemo } from 'react'
import { Card, Tag, Progress, Collapse, Empty } from 'antd'
import { useGameStore } from '@/stores/gameStore'
import { matchTeams } from '@/services/teamService'
import { getChampionById } from '@/utils/dataLoader'

const ROWS = 4
const COLS = 7

function getChampionName(id: string): string {
  return getChampionById(id)?.name ?? id
}

export default function TeamPanel() {
  const ownedChampions = useGameStore((s) => s.ownedChampions)
  const baseItems = useGameStore((s) => s.baseItems)
  const completedItems = useGameStore((s) => s.completedItems)

  const allItems = useMemo(
    () => [...baseItems, ...completedItems],
    [baseItems, completedItems]
  )

  const results = useMemo(
    () => matchTeams(ownedChampions, allItems),
    [ownedChampions, allItems]
  )

  if (results.length === 0) {
    return <Empty description="暂无阵容数据" image={Empty.PRESENTED_IMAGE_SIMPLE} />
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="section-title">
        推荐阵容（基于 {ownedChampions.length} 个已有英雄）
      </div>

      {results.slice(0, 6).map((result) => (
        <Collapse
          key={result.team.id}
          ghost
          items={[
            {
              key: result.team.id,
              label: (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%' }}>
                  <span className={`tier-badge tier-${result.team.tier}`}>
                    {result.team.tier}
                  </span>
                  <span style={{ fontWeight: 500, flex: 1 }}>{result.team.name}</span>
                  <Progress
                    percent={result.matchScore}
                    size="small"
                    style={{ width: 100 }}
                    strokeColor={
                      result.matchScore >= 60 ? '#52c41a' :
                      result.matchScore >= 30 ? '#faad14' : '#f5222d'
                    }
                    format={(p) => `${p}%`}
                  />
                </div>
              ),
              children: (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {/* 阵容信息 */}
                  <div className="stat-row">
                    <span>均排 <span className="stat-value">{result.team.avgPlacement.toFixed(1)}</span></span>
                    <span>前四 <span className="stat-value">{result.team.top4Rate}%</span></span>
                    <span>登顶 <span className="stat-value">{result.team.winRate}%</span></span>
                  </div>

                  <div style={{ fontSize: 12, color: '#a0aec0' }}>
                    {result.team.playstyle}
                  </div>

                  {/* 站位图 */}
                  <div>
                    <div className="section-title">站位</div>
                    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${COLS}, 1fr)`, gap: 2 }}>
                      {Array.from({ length: ROWS * COLS }).map((_, i) => {
                        const row = Math.floor(i / COLS)
                        const col = i % COLS
                        const champ = result.team.champions.find(
                          (c) => c.position.row === row && c.position.col === col
                        )
                        const isOwned = champ && ownedChampions.includes(champ.championId)
                        return (
                          <div
                            key={i}
                            style={{
                              width: 32,
                              height: 32,
                              borderRadius: 4,
                              background: champ
                                ? isOwned
                                  ? 'rgba(82, 196, 26, 0.3)'
                                  : 'rgba(255, 255, 255, 0.08)'
                                : 'rgba(255, 255, 255, 0.02)',
                              border: champ
                                ? isOwned
                                  ? '1px solid #52c41a'
                                  : '1px solid rgba(255,255,255,0.15)'
                                : '1px solid transparent',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: 9,
                              color: isOwned ? '#52c41a' : '#718096',
                            }}
                          >
                            {champ ? getChampionName(champ.championId).slice(0, 2) : ''}
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* 缺失英雄 */}
                  {result.missingChampions.length > 0 && (
                    <div>
                      <div className="section-title">需要追的英雄</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {result.missingChampions.map((mc) => (
                          <Tag
                            key={mc.championId}
                            color={
                              mc.priority === 'high' ? 'red' :
                              mc.priority === 'medium' ? 'orange' : 'default'
                            }
                          >
                            {getChampionName(mc.championId)}
                          </Tag>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 缺失装备 */}
                  {result.missingItems.length > 0 && (
                    <div>
                      <div className="section-title">建议选秀拿</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {result.missingItems.map((itemId) => (
                          <Tag key={itemId} color="blue">{itemId}</Tag>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 转型建议 */}
                  {result.shouldPivot && (
                    <div style={{
                      padding: '8px 12px',
                      background: 'rgba(245, 34, 45, 0.1)',
                      border: '1px solid rgba(245, 34, 45, 0.2)',
                      borderRadius: 6,
                      fontSize: 12,
                      color: '#f5222d',
                    }}>
                      ⚠️ {result.pivotReason}
                    </div>
                  )}
                </div>
              ),
            },
          ]}
          style={{ background: 'transparent' }}
        />
      ))}
    </div>
  )
}
