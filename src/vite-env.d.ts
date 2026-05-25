/// <reference types="vite/client" />

interface ElectronAPI {
  toggleExpand: () => void
  minimize: () => void
  close: () => void
  dragWindow: (pos: { x: number; y: number }) => void
  onExpandStateChanged: (callback: (expanded: boolean) => void) => void
  onTriggerScreenshot: (callback: () => void) => void
  onScreenshotCaptured: (callback: (dataUrl: string) => void) => void
  triggerScreenshot: () => void
}

declare interface Window {
  electronAPI: ElectronAPI
}
