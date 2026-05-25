import { useEffect, useState } from 'react'
import { useUIStore } from '@/stores/uiStore'
import { useGameStore } from '@/stores/gameStore'
import FloatingWidget from '@/components/FloatingWidget'
import ExpandedPanel from '@/components/ExpandedPanel'
import Onboarding from '@/components/Onboarding'
import { processScreenshot } from '@/utils/screenshot'

export default function App() {
  const isExpanded = useUIStore((s) => s.isExpanded)
  const setExpanded = useUIStore((s) => s.setExpanded)
  const setScreenshotting = useUIStore((s) => s.setScreenshotting)
  const gameStore = useGameStore()

  const [showOnboarding, setShowOnboarding] = useState(() => {
    return !localStorage.getItem('tft-onboarded')
  })

  useEffect(() => {
    window.electronAPI.onExpandStateChanged((expanded) => {
      setExpanded(expanded)
    })

    // F2 触发截图（主进程会捕获屏幕并发送回来）
    window.electronAPI.onTriggerScreenshot(() => {
      setScreenshotting(true)
    })

    // 接收截图数据并处理
    window.electronAPI.onScreenshotCaptured((dataUrl) => {
      processScreenshot(dataUrl, gameStore)
        .finally(() => setScreenshotting(false))
    })
  }, [setExpanded, setScreenshotting, gameStore])

  if (showOnboarding) {
    return <Onboarding onComplete={() => setShowOnboarding(false)} />
  }

  return isExpanded ? <ExpandedPanel /> : <FloatingWidget />
}
