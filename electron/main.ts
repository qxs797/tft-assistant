import { app, BrowserWindow, ipcMain, screen, globalShortcut, desktopCapturer } from 'electron'
import path from 'path'

let mainWindow: BrowserWindow | null = null
let isExpanded = false

const FLOAT_WIDTH = 320
const FLOAT_HEIGHT = 420
const EXPANDED_WIDTH = 860
const EXPANDED_HEIGHT = 640

function createWindow() {
  const { width: screenWidth, height: screenHeight } = screen.getPrimaryDisplay().workAreaSize

  mainWindow = new BrowserWindow({
    width: FLOAT_WIDTH,
    height: FLOAT_HEIGHT,
    x: screenWidth - FLOAT_WIDTH - 20,
    y: 20,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: false,
    skipTaskbar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  // 开发环境加载 Vite 开发服务器，生产环境加载打包文件
  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL)
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }

  // 注册全局快捷键 F2 用于截图
  globalShortcut.register('F2', () => {
    captureScreen()
  })
}

async function captureScreen() {
  if (!mainWindow) return

  try {
    const sources = await desktopCapturer.getSources({
      types: ['screen'],
      thumbnailSize: screen.getPrimaryDisplay().size,
    })

    if (sources.length > 0) {
      const source = sources[0]
      const thumbnail = source.thumbnail.toDataURL()
      mainWindow.webContents.send('screenshot-captured', thumbnail)
    }
  } catch (error) {
    console.error('Screenshot capture failed:', error)
  }
}

function registerIpcHandlers() {
  // 切换悬浮窗/展开面板
  ipcMain.on('toggle-expand', () => {
    if (!mainWindow) return

    const { width: screenWidth, height: screenHeight } = screen.getPrimaryDisplay().workAreaSize

    if (isExpanded) {
      mainWindow.setResizable(true)
      mainWindow.setSize(FLOAT_WIDTH, FLOAT_HEIGHT)
      mainWindow.setPosition(screenWidth - FLOAT_WIDTH - 20, 20)
      mainWindow.setResizable(false)
    } else {
      mainWindow.setResizable(true)
      mainWindow.setSize(EXPANDED_WIDTH, EXPANDED_HEIGHT)
      const x = Math.round((screenWidth - EXPANDED_WIDTH) / 2)
      const y = Math.round((screenHeight - EXPANDED_HEIGHT) / 2)
      mainWindow.setPosition(x, y)
      mainWindow.setResizable(false)
    }

    isExpanded = !isExpanded
    mainWindow.webContents.send('expand-state-changed', isExpanded)
  })

  // 最小化
  ipcMain.on('minimize-window', () => {
    mainWindow?.minimize()
  })

  // 关闭
  ipcMain.on('close-window', () => {
    mainWindow?.close()
  })

  // 拖动窗口
  ipcMain.on('window-drag', (_, { x, y }) => {
    mainWindow?.setPosition(x, y)
  })

  // 手动触发截图
  ipcMain.on('trigger-screenshot', () => {
    captureScreen()
  })
}

app.whenReady().then(() => {
  registerIpcHandlers()
  createWindow()
})

app.on('window-all-closed', () => {
  globalShortcut.unregisterAll()
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})
