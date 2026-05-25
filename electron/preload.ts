import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  toggleExpand: () => ipcRenderer.send('toggle-expand'),
  minimize: () => ipcRenderer.send('minimize-window'),
  close: () => ipcRenderer.send('close-window'),
  dragWindow: (pos: { x: number; y: number }) => ipcRenderer.send('window-drag', pos),
  onExpandStateChanged: (callback: (expanded: boolean) => void) => {
    ipcRenderer.on('expand-state-changed', (_, expanded) => callback(expanded))
  },
  onTriggerScreenshot: (callback: () => void) => {
    ipcRenderer.on('trigger-screenshot', () => callback())
  },
  onScreenshotCaptured: (callback: (dataUrl: string) => void) => {
    ipcRenderer.on('screenshot-captured', (_, dataUrl) => callback(dataUrl))
  },
  triggerScreenshot: () => ipcRenderer.send('trigger-screenshot'),
})
