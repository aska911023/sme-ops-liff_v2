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

const DICTS = { en, vi }

let observer = null
let activeDict = null

const ZH = /[一-鿿]/
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'TEXTAREA'])
const ATTRS = ['placeholder', 'title', 'aria-label', 'alt']

function translate(raw) {
  if (!activeDict) return null
  const key = raw.trim()
  if (!key) return null
  const hit = activeDict[key]
  if (hit && hit !== key) return raw.replace(key, hit)
  return null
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

/** 啟用 DOM 翻譯層。lang 為 'zh' 時關閉（需 reload 才能還原已被改寫的節點）。 */
export function startDomTranslate(lang) {
  stopDomTranslate()
  activeDict = DICTS[lang] || null
  if (!activeDict) return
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
  activeDict = null
}
