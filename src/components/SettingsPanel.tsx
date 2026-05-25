import { Slider, Switch, Select, Button, Divider } from 'antd'
import { CameraOutlined, ReloadOutlined } from '@ant-design/icons'
import { useUIStore } from '@/stores/uiStore'
import { useGameStore } from '@/stores/gameStore'

export default function SettingsPanel() {
  const opacity = useUIStore((s) => s.opacity)
  const setOpacity = useUIStore((s) => s.setOpacity)
  const resetGame = useGameStore((s) => s.resetGame)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <div className="section-title">窗口设置</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13 }}>窗口透明度</span>
            <Slider
              min={0.3}
              max={1}
              step={0.05}
              value={opacity}
              onChange={setOpacity}
              style={{ width: 160 }}
              tooltip={{ formatter: (v) => `${Math.round((v ?? 0.92) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      <Divider style={{ margin: '4px 0', borderColor: 'rgba(255,255,255,0.06)' }} />

      <div>
        <div className="section-title">数据设置</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13 }}>数据源</span>
            <Select
              size="small"
              defaultValue="auto"
              style={{ width: 160 }}
              options={[
                { label: '自动（MetaTFT + Tactics.tools）', value: 'auto' },
                { label: 'MetaTFT', value: 'metatft' },
                { label: 'Tactics.tools', value: 'tactics' },
              ]}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13 }}>胜率指标偏好</span>
            <Select
              size="small"
              defaultValue="avgPlacement"
              style={{ width: 160 }}
              options={[
                { label: '平均排名', value: 'avgPlacement' },
                { label: '前四率', value: 'top4Rate' },
                { label: '登顶率', value: 'winRate' },
              ]}
            />
          </div>
        </div>
      </div>

      <Divider style={{ margin: '4px 0', borderColor: 'rgba(255,255,255,0.06)' }} />

      <div>
        <div className="section-title">功能开关</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13 }}>截图识别（F2）</span>
            <Switch defaultChecked />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13 }}>自动填充推荐</span>
            <Switch defaultChecked />
          </div>
        </div>
      </div>

      <Divider style={{ margin: '4px 0', borderColor: 'rgba(255,255,255,0.06)' }} />

      <div>
        <div className="section-title">快捷操作</div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Button
            icon={<CameraOutlined />}
            onClick={() => window.electronAPI.triggerScreenshot()}
            style={{ flex: 1 }}
          >
            截图识别
          </Button>
          <Button
            icon={<ReloadOutlined />}
            onClick={resetGame}
            style={{ flex: 1 }}
          >
            重置数据
          </Button>
        </div>
      </div>

      <Divider style={{ margin: '4px 0', borderColor: 'rgba(255,255,255,0.06)' }} />

      <div style={{ fontSize: 11, color: '#718096', textAlign: 'center' }}>
        云顶之弈智能助手 v1.0.0 | 数据版本 14.1
      </div>
    </div>
  )
}
