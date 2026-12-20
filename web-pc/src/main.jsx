import React from 'react'
import { createRoot } from 'react-dom/client'
import './design-system/index.css'
import { initTheme } from './design-system/index.js'
import App from './App.jsx'

// 应用启动前应用主题（index.html 中的内联脚本已提前设置 data-theme，避免首屏闪烁）
initTheme()

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
