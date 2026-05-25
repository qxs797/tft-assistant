import React from 'react'
import ReactDOM from 'react-dom/client'
import { ConfigProvider, theme } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import App from './App'
import './styles/global.css'
import { initLocale } from '@/utils/i18n'

// 初始化语言设置
initLocale()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ConfigProvider
      locale={zhCN}
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: '#4299e1',
          borderRadius: 8,
          colorBgContainer: 'rgba(255, 255, 255, 0.06)',
          colorBgElevated: 'rgba(15, 20, 35, 0.95)',
          colorText: '#e0e0e0',
          colorTextSecondary: '#a0aec0',
          fontSize: 13,
        },
      }}
    >
      <App />
    </ConfigProvider>
  </React.StrictMode>
)
