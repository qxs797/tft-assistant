import { Tabs } from 'antd'
import { useUIStore } from '@/stores/uiStore'
import EquipmentPanel from '@/components/EquipmentPanel'
import TeamPanel from '@/components/TeamPanel'
import RunePanel from '@/components/RunePanel'
import EconomyPanel from '@/components/EconomyPanel'
import SettingsPanel from '@/components/SettingsPanel'

const tabItems = [
  { key: 'equipment', label: '装备推荐', children: <EquipmentPanel /> },
  { key: 'team', label: '阵容推荐', children: <TeamPanel /> },
  { key: 'rune', label: '符文推荐', children: <RunePanel /> },
  { key: 'economy', label: '经济决策', children: <EconomyPanel /> },
  { key: 'settings', label: '设置', children: <SettingsPanel /> },
]

export default function ExpandedPanel() {
  const activeTab = useUIStore((s) => s.activeTab)
  const setActiveTab = useUIStore((s) => s.setActiveTab)
  const toggleExpand = useUIStore((s) => s.toggleExpand)

  return (
    <div className="expanded-panel">
      {/* 标题栏 */}
      <div className="title-bar">
        <h3>TFT 智能助手 — 完整面板</h3>
        <div className="title-bar-actions">
          <button onClick={toggleExpand}>◁</button>
          <button onClick={() => window.electronAPI.minimize()}>─</button>
          <button onClick={() => window.electronAPI.close()}>✕</button>
        </div>
      </div>

      {/* Tab 内容 */}
      <div style={{ flex: 1, overflow: 'hidden', padding: '0 4px' }}>
        <Tabs
          activeKey={activeTab}
          onChange={(key) => setActiveTab(key as typeof activeTab)}
          items={tabItems}
          style={{ height: '100%' }}
          tabBarStyle={{ margin: '0 8px' }}
        />
      </div>
    </div>
  )
}
