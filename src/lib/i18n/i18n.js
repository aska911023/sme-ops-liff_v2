// i18next 設定 — 自然鍵（中文字串直接當 key），與 ERP 端 src/lib/i18n/i18n.js 同一套做法。
//
//   zh：無 zh resource → t() 回傳 key 本身（中文）。
//   en / vi：查對照表；查不到 → 回傳 key（中文），未翻譯處先維持中文，可逐批補。
//
// 選 vi（越南文）是因為外籍移工為主要使用者；翻譯範圍以低權限員工實際會用的
// 頁面為限（打卡 / 班表 / 請假 / 加班 / 薪資 / 出勤 / 申請進度）。
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './en'
import vi from './vi'

export const SUPPORTED = ['zh', 'en', 'vi']
export const LANG_LABEL = { zh: '中文', en: 'English', vi: 'Tiếng Việt' }

const STORAGE_KEY = 'liff_lang'

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (SUPPORTED.includes(saved)) return saved
  } catch { /* 無痕模式或被封鎖 → 落回預設 */ }
  // 沒存過 → 看裝置語言，越南語系使用者直接給越南文
  try {
    const nav = (navigator.language || '').toLowerCase()
    if (nav.startsWith('vi')) return 'vi'
    if (nav.startsWith('en')) return 'en'
  } catch { /* 忽略 */ }
  return 'zh'
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    vi: { translation: vi },
  },
  lng: initialLang(),
  fallbackLng: false,      // 查不到不 fallback → 回 key（中文）
  keySeparator: false,     // 中文字串不當巢狀 key
  nsSeparator: false,      // 中文含「:」不當 namespace
  returnEmptyString: false,
  interpolation: { escapeValue: false },
})

export function setLang(lang) {
  if (!SUPPORTED.includes(lang)) return
  try { localStorage.setItem(STORAGE_KEY, lang) } catch { /* 忽略 */ }
  i18n.changeLanguage(lang)
}

export function getLang() {
  return SUPPORTED.includes(i18n.language) ? i18n.language : 'zh'
}

export default i18n
