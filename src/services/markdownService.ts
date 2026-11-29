import hljs from 'highlight.js/lib/core'
import dart from 'highlight.js/lib/languages/dart'
import { Marked } from 'marked'
import mermaid from 'mermaid'

// Register Dart syntax for highlight.js
hljs.registerLanguage('dart', dart)

// Initialize Mermaid with monochrome theme matching the site
let isMermaidInitialized = false
export function initMermaid() {
  if (isMermaidInitialized || typeof window === 'undefined') return
  try {
    mermaid.initialize({
      startOnLoad: false,
      suppressErrorRendering: true,
      theme: 'base',
      securityLevel: 'loose',
      fontFamily: 'Plus Jakarta Sans, sans-serif',
      flowchart: {
        htmlLabels: true,
        useMaxWidth: true,
        curve: 'basis',
        padding: 16,
      },
      themeVariables: {
        primaryColor: '#FAFAFA',
        primaryTextColor: '#09090b',
        primaryBorderColor: '#27272a',
        lineColor: '#52525b',
        secondaryColor: '#f4f4f5',
        tertiaryColor: '#ffffff',
        edgeLabelBackground: '#ffffff',
        clusterBkg: '#f4f4f5',
        clusterBorder: '#d4d4d8',
      },
    })
    isMermaidInitialized = true
  } catch (err) {
    console.warn('Failed to initialize Mermaid:', err)
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export function getSectionId(text: string): string {
  const plainText = text.replace(/<[^>]*>/g, '').trim()
  return slugify(plainText)
}

export interface TocHeading {
  id: string
  text: string
  level: number
}

export interface RenderedArticle {
  html: string
  headings: TocHeading[]
}

function normalizeProseDollarTokens(md: string): string {
  // Preserve code blocks by splitting on ```
  const parts = md.split(/(```[\s\S]*?```)/g)
  return parts
    .map((part) => {
      if (part.startsWith('```')) {
        return part
      }
      // In prose, replace $token$ (e.g. $A$, $B$, $T$, $S$) with `token`
      return part.replace(/\$([a-zA-Z0-9_]+)\$/g, '`$1`')
    })
    .join('')
}

export function renderMarkdown(rawMd: string): RenderedArticle {
  const headings: TocHeading[] = []
  const cleanMd = normalizeProseDollarTokens(rawMd)

  const markedInstance = new Marked({
    gfm: true,
    breaks: false,
  })

  // Custom renderer only for code blocks and headings with stable anchors
  markedInstance.use({
    renderer: {
      heading({ text, depth }) {
        // Strip HTML if any
        const plainText = text.replace(/<[^>]*>/g, '').trim()
        const id = getSectionId(plainText)

        if (depth === 2 || depth === 3) {
          headings.push({
            id,
            text: plainText,
            level: depth,
          })
        }

        const fontSizeClass =
          depth === 2
            ? 'font-display text-2xl md:text-3xl font-bold tracking-tight text-neutral-950 mt-12 mb-4 scroll-mt-28'
            : depth === 3
              ? 'font-display text-xl md:text-2xl font-bold tracking-tight text-neutral-900 mt-8 mb-3 scroll-mt-28'
              : 'font-display text-lg font-bold text-neutral-900 mt-6 mb-2 scroll-mt-28'

        return `
          <h${depth} id="${id}" class="${fontSizeClass} group relative">
            <a href="#${id}" class="inline-flex items-center gap-2 hover:underline decoration-neutral-400">
              ${text}
              <span class="opacity-0 group-hover:opacity-100 text-neutral-400 text-sm font-normal transition-opacity" aria-hidden="true">#</span>
            </a>
          </h${depth}>
        `
      },
      code({ text, lang }) {
        const language = (lang || '').trim().toLowerCase()

        if (language === 'mermaid') {
          // Unique container for client-side rendering
          const uniqueId = `mermaid-${Math.random().toString(36).slice(2, 9)}`
          const encodedChart = encodeURIComponent(text.trim())
          return `
            <div class="my-8 max-w-2xl mx-auto rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-4 sm:p-5 shadow-xs overflow-hidden">
              <div class="flex items-center justify-between text-xs font-mono text-neutral-400 mb-3 pb-2.5 border-b border-neutral-200 uppercase tracking-widest">
                <span class="flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-neutral-900"></span>
                  <span>Architecture Diagram &bull; Mermaid</span>
                </span>
                <span class="text-[10px] text-neutral-500 hidden sm:inline">Vector Flow</span>
              </div>
              <div class="mermaid-diagram-wrapper overflow-x-auto flex justify-center py-2">
                <div class="mermaid flex justify-center items-center" id="${uniqueId}" data-chart="${encodedChart}"></div>
              </div>
            </div>
          `
        }

        let highlightedCode = text
        const codeLang = language || 'dart'
        if (hljs.getLanguage(codeLang)) {
          try {
            highlightedCode = hljs.highlight(text, { language: codeLang }).value
          } catch {
            highlightedCode = text
          }
        }

        const displayLang = codeLang.toUpperCase()

        return `
          <div class="code-block-container my-6 rounded-2xl border border-neutral-800 bg-neutral-950 text-neutral-100 shadow-md overflow-hidden">
            <div class="flex items-center justify-between px-5 py-3 border-b border-neutral-800 text-xs font-mono bg-neutral-900/60">
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-neutral-700"></span>
                <span class="text-neutral-300 font-bold tracking-widest text-[11px]">${displayLang}</span>
              </div>
              <button
                type="button"
                class="copy-code-btn inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-sans font-medium text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                data-code="${encodeURIComponent(text)}"
                aria-label="Copy code to clipboard"
              >
                <svg class="w-3.5 h-3.5 copy-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span class="copy-text">Copy</span>
              </button>
            </div>
            <pre class="p-5 overflow-x-auto text-xs sm:text-[13px] leading-relaxed font-mono"><code class="hljs language-${codeLang}">${highlightedCode}</code></pre>
          </div>
        `
      },
    },
  })

  const html = markedInstance.parse(cleanMd) as string
  return { html, headings }
}

export async function renderAllMermaidDiagrams() {
  if (typeof window === 'undefined') return
  initMermaid()

  // Clean up any stray error containers that might have been appended to document.body
  document.querySelectorAll('[id^="dsvg-"], [id^="dmermaid"]').forEach((stray) => stray.remove())

  const elements = document.querySelectorAll<HTMLElement>('.mermaid')
  for (const el of elements) {
    if (el.getAttribute('data-processed')) continue
    const rawChart = el.getAttribute('data-chart')
    const chartSource = rawChart ? decodeURIComponent(rawChart) : el.textContent?.trim() || ''
    if (!chartSource) continue

    const svgId = `svg-${Math.random().toString(36).slice(2, 9)}`
    try {
      el.setAttribute('data-processed', 'true')
      const { svg, bindFunctions } = await mermaid.render(svgId, chartSource)
      el.innerHTML = svg
      if (bindFunctions) {
        bindFunctions(el)
      }
    } catch (err) {
      console.warn('Error rendering Mermaid diagram node:', err)
      const stray = document.getElementById(`d${svgId}`)
      if (stray) stray.remove()
      document.querySelectorAll(`[id*="${svgId}"]`).forEach((strayEl) => {
        if (strayEl !== el && strayEl.parentElement === document.body) {
          strayEl.remove()
        }
      })
      el.innerHTML = `<pre class="text-xs font-mono text-left p-4 bg-neutral-100 rounded-lg overflow-x-auto text-neutral-700"><code>${chartSource}</code></pre>`
    }
  }
}
