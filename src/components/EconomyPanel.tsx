import { useMemo } from 'react'
import { Slider, InputNumber, Select, Card } from 'antd'
import { useGameStore } from '@/stores/gameStore'
import { getAdvice } from '@/services/economyService'
import type { GameStage } from '@/types/game'

export default function EconomyPanel() {
  const economy = useGameStore((s) => s.economy)
  const setEconomy = useGameStore((s) => s.setEconomy)
  const stage = useGameStore((s) => s.stage)
  const setStage = useGameStore((s) => s.setStage)

  const advice = useMemo(() => getAdvice({ ...economy, stage }), [economy, stage])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* 建议展示 */}
      <div style={{
        padding: '20px',
        background: advice.priority === 'critical'
          ? 'rgba(245, 34, 45, 0.08)'
          : advice.priority === 'normal'
          ? 'rgba(250, 173, 20, 0.08)'
          : 'rgba(82, 196, 26, 0.08)',
        border: `1px solid ${
          advice.priority === 'critical' ? 'rgba(245, 34, 45, 0.2)' :
          advice.priority === 'normal' ? 'rgba(250, 173, 20, 0.2)' :
          'rgba(82, 196, 26, 0.2)'
        }`,
        borderRadius: 10,
        textAlign: 'center',
      }}>
        <div style={{ fontSize: 36, marginBottom: 8 }}>{advice.icon}</div>
        <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>{advice.text}</div>
        <div style={{ fontSize: 12, color: '#a0aec0' }}>{advice.detail}</div>
      </div>

      {/* 状态输入 */}
      <div>
        <div className="section-title">当前状态</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 60, fontSize: 12, color: '#a0aec0' }}>游戏阶段</span>
            <Select
              size="small"
              value={stage}
              onChange={setStage}
              style={{ width: 120 }}
              options={[
                { label: '前期 (1-3)', value: 'early' },
                { label: '中期 (4-5)', value: 'mid' },
                { label: '后期 (6+)', value: 'late' },
              ]}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 60, fontSize: 12, color: '#a0aec0' }}>金币</span>
            <Slider
              min={0}
              max={100}
              value={economy.gold}
              onChange={(v) => setEconomy({ gold: v })}
              style={{ flex: 1 }}
              tooltip={{ formatter: (v) => `${v} 金` }}
            />
            <span style={{ width: 40, textAlign: 'right', fontWeight: 500 }}>{economy.gold}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 60, fontSize: 12, color: '#a0aec0' }}>等级</span>
            <Slider
              min={1}
              max={10}
              value={economy.level}
              onChange={(v) => setEconomy({ level: v })}
              style={{ flex: 1 }}
            />
            <span style={{ width: 40, textAlign: 'right', fontWeight: 500 }}>{economy.level}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 60, fontSize: 12, color: '#a0aec0' }}>血量</span>
            <Slider
              min={0}
              max={100}
              value={economy.health}
              onChange={(v) => setEconomy({ health: v })}
              style={{ flex: 1 }}
              tooltip={{ formatter: (v) => `${v} HP` }}
              trackStyle={{
                background: economy.health <= 30 ? '#f5222d' : economy.health <= 60 ? '#faad14' : '#52c41a',
              }}
              handleStyle={{
                borderColor: economy.health <= 30 ? '#f5222d' : economy.health <= 60 ? '#faad14' : '#52c41a',
              }}
            />
            <span style={{ width: 40, textAlign: 'right', fontWeight: 500 }}>{economy.health}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 60, fontSize: 12, color: '#a0aec0' }}>连胜/败</span>
            <Slider
              min={-5}
              max={5}
              value={economy.streak}
              onChange={(v) => setEconomy({ streak: v })}
              style={{ flex: 1 }}
              tooltip={{ formatter: (v) => v != null && v > 0 ? `连胜 ${v}` : v != null && v < 0 ? `连败 ${Math.abs(v)}` : '无' }}
            />
            <span style={{
              width: 40,
              textAlign: 'right',
              fontWeight: 500,
              color: economy.streak > 0 ? '#52c41a' : economy.streak < 0 ? '#f5222d' : '#a0aec0',
            }}>
              {economy.streak > 0 ? `+${economy.streak}` : economy.streak}
            </span>
          </div>
        </div>
      </div>

      {/* 经济提示 */}
      <div style={{ fontSize: 11, color: '#718096', padding: '8px 0' }}>
        提示：拖动滑块调整当前状态，系统会自动给出运营建议
      </div>
    </div>
  )
}
