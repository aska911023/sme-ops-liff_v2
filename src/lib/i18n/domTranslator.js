// ────────────────────────────────────────────────────────────
// 過渡期 DOM 翻譯 fallback（中 → en / vi）
//
// 已用 t() 轉過的頁 → i18next 已輸出目標語言，這裡看到非中文就不動。
// 還沒轉的頁 → 用同一份字典把殘留的中文字換掉。
// 逐頁升級成正規 t() 之後，這層自然就碰不到那些字了。
//
// 與 ERP 端 src/lib/i18n/domTranslator.js 同一套做法。
// ────────────────────────────────────────────────────────────
import en from './en'
import vi from './vi'
import PATTERNS from './patterns'

const DICTS = { en, vi }

let observer = null
let activeDict = null
let activeLang = null

const ZH = /[一-鿿]/
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'TEXTAREA'])
const ATTRS = ['placeholder', 'title', 'aria-label', 'alt']
// 「A · B」這種以中點串起來的組合句，逐段查字典比整句查得到的機會高
const SEP = / · /

function fromDict(key, dict) {
  const hit = dict[key]
  return hit && hit !== key ? hit : null
}

/** 樣板字串（`${n} 小時`）無法當字典 key，用正則抓骨架、還原變動部分。 */
function fromPattern(key, dict, lang) {
  for (const [re, enTpl, viTpl] of PATTERNS) {
    const m = key.match(re)
    if (!m) continue
    const tpl = lang === 'vi' ? viTpl : enTpl
    return tpl.replace(/\$(\d)/g, (_, i) => {
      const g = m[Number(i)]
      if (g == null) return ''
      // 捕獲到的可能本身是可翻的詞（「特休」「業績」），查得到就換
      return fromDict(g.trim(), dict) || g
    })
  }
  return null
}

/** 逐段翻「請假 · 2026-12-01」這類組合句；至少一段翻成功才採用。 */
function fromSegments(key, dict, lang) {
  if (!SEP.test(key)) return null
  let changed = false
  const out = key.split(SEP).map((seg) => {
    const s = seg.trim()
    const t = fromDict(s, dict) || fromPattern(s, dict, lang)
    if (t) { changed = true; return t }
    return seg
  })
  return changed ? out.join(' · ') : null
}

/**
 * 查一段文字的譯文：字典精確比對 → 樣式比對 → 「·」逐段比對。
 * 查不到回 null（呼叫端據此決定不動原文）。純函式，便於單獨驗證。
 */
export function translateText(raw, lang) {
  const dict = DICTS[lang]
  if (!dict || typeof raw !== 'string') return null
  const key = raw.trim()
  if (!key) return null
  const hit = fromDict(key, dict)
    || fromPattern(key, dict, lang)
    || fromSegments(key, dict, lang)
  // 用函式形式替換：譯文可能含 $（NT$ 1,000），字串形式會被當成特殊樣式
  return hit ? raw.replace(key, () => hit) : null
}

function translate(raw) {
  return activeDict ? translateText(raw, activeLang) : null
}

function translateTextNode(node) {
  const v = node.nodeValue
  if (!v || !ZH.test(v)) return
  const out = translate(v)
  if (out != null && out !== v) node.nodeValue = out
}

function translateAttrs(el) {
  if (!el || !el.getAttribute) return
  for (const a of ATTRS) {
    const v = el.getAttribute(a)
    if (v && ZH.test(v)) {
      const out = translate(v)
      if (out != null && out !== v) el.setAttribute(a, out)
    }
  }
}

function walk(root) {
  if (!root) return
  if (root.nodeType === Node.TEXT_NODE) { translateTextNode(root); return }
  if (root.nodeType !== Node.ELEMENT_NODE) return
  if (SKIP_TAGS.has(root.tagName)) return
  translateAttrs(root)
  const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const p = n.parentElement
      if (p && SKIP_TAGS.has(p.tagName)) return NodeFilter.FILTER_REJECT
      return ZH.test(n.nodeValue || '') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
    },
  })
  const batch = []
  while (it.nextNode()) batch.push(it.currentNode)
  batch.forEach(translateTextNode)
  root.querySelectorAll?.('[placeholder],[title],[aria-label],[alt]').forEach(translateAttrs)
}

// ── alert / confirm ──
// 這兩個不走 DOM，MutationObserver 看不到，但錯誤與確認訊息恰好是最需要
// 母語的時候（額度不足、時段重疊、刪除確認）。在此集中代理，頁面不必改。
const nativeDialogs = { alert: null, confirm: null }

/** 整句查不到時逐行查 —— alert 常是多行訊息。 */
function translateMessage(msg) {
  if (typeof msg !== 'string' || !ZH.test(msg)) return msg
  const whole = translate(msg)
  if (whole != null) return whole
  if (!msg.includes('\n')) return msg
  let changed = false
  const out = msg.split('\n').map((line) => {
    const t = line.trim() ? translate(line) : null
    if (t != null) { changed = true; return t }
    return line
  })
  return changed ? out.join('\n') : msg
}

function installDialogTranslate() {
  if (nativeDialogs.alert) return
  nativeDialogs.alert = window.alert.bind(window)
  nativeDialogs.confirm = window.confirm.bind(window)
  window.alert = (msg) => nativeDialogs.alert(translateMessage(msg))
  window.confirm = (msg) => nativeDialogs.confirm(translateMessage(msg))
}

function removeDialogTranslate() {
  if (!nativeDialogs.alert) return
  window.alert = nativeDialogs.alert
  window.confirm = nativeDialogs.confirm
  nativeDialogs.alert = null
  nativeDialogs.confirm = null
}

/** 啟用 DOM 翻譯層。lang 為 'zh' 時關閉（需 reload 才能還原已被改寫的節點）。 */
export function startDomTranslate(lang) {
  stopDomTranslate()
  activeDict = DICTS[lang] || null
  activeLang = activeDict ? lang : null
  if (!activeDict) return
  installDialogTranslate()
  walk(document.body)
  observer = new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === 'characterData') translateTextNode(m.target)
      else m.addedNodes.forEach(walk)
    }
  })
  observer.observe(document.body, {
    childList: true, subtree: true, characterData: true,
  })
}

export function stopDomTranslate() {
  if (observer) { observer.disconnect(); observer = null }
  removeDialogTranslate()
  activeDict = null
  activeLang = null
}
