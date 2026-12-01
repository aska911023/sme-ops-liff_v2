import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import App from './App'
import ErrorBoundary from './components/ErrorBoundary'
import './index.css'
import { applyFontScale, getFontScale } from './lib/fontScale.js'
import i18n, { getLang } from './lib/i18n/i18n'
import { startDomTranslate } from './lib/i18n/domTranslator'

// 套用使用者偏好的字體大小（從 localStorage）
applyFontScale(getFontScale())

// 非中文時啟用 DOM 翻譯過渡層：尚未改用 t() 的頁面仍能顯示目標語言。
// 逐頁改成 t() 之後，這層自然就不會再碰到那些字。
if (getLang() !== 'zh') startDomTranslate(getLang())
i18n.on('languageChanged', (lng) => {
  if (lng === 'zh') window.location.reload()   // 已被改寫的節點需重載才能還原
  else startDomTranslate(lng)
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>
)
