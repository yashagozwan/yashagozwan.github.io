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
        useMaxWidth: false,
        curve: 'basis',
        padding: 24,
        nodeSpacing: 45,
        rankSpacing: 45,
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
        fontFamily: 'Plus Jakarta Sans, sans-serif',
        fontSize: '13px',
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
            <div class="mermaid-card my-8 w-full rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-4 sm:p-6 shadow-xs overflow-hidden transition-all duration-300" data-mermaid-card>
              <!-- Card Header with Meta & Zoom Controls -->
              <div class="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-neutral-400 mb-4 pb-3 border-b border-neutral-200 uppercase tracking-wider">
                <div class="flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-neutral-900"></span>
                  <span class="font-bold text-neutral-900">Architecture Diagram</span>
                  <span class="text-neutral-300 hidden sm:inline">&bull;</span>
                  <span class="text-[10px] text-neutral-500 hidden sm:inline">Vector Flow</span>
                </div>

                <!-- Interactive Zoom & Action Controls -->
                <div class="flex items-center gap-1 bg-white border border-neutral-200 rounded-lg p-0.5 shadow-xs">
                  <button
                    type="button"
                    class="mermaid-zoom-out w-7 h-7 rounded-md flex items-center justify-center text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 transition-colors cursor-pointer text-sm font-bold"
                    title="Zoom Out (-)"
                    aria-label="Zoom Out"
                  >
                    &minus;
                  </button>
                  <span class="mermaid-zoom-badge text-[11px] font-mono px-1.5 min-w-[44px] text-center text-neutral-700 select-none">
                    100%
                  </span>
                  <button
                    type="button"
                    class="mermaid-zoom-in w-7 h-7 rounded-md flex items-center justify-center text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 transition-colors cursor-pointer text-sm font-bold"
                    title="Zoom In (+)"
                    aria-label="Zoom In"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    class="mermaid-zoom-reset w-7 h-7 rounded-md flex items-center justify-center text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 transition-colors cursor-pointer text-xs"
                    title="Reset Zoom"
                    aria-label="Reset Zoom"
                  >
                    &#8634;
                  </button>
                  <span class="w-px h-4 bg-neutral-200 mx-0.5" aria-hidden="true"></span>
                  <button
                    type="button"
                    class="mermaid-fullscreen-trigger w-7 h-7 rounded-md flex items-center justify-center text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 transition-colors cursor-pointer text-xs"
                    title="Expand Fullscreen"
                    aria-label="Expand Fullscreen"
                  >
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                    </svg>
                  </button>
                </div>
              </div>

              <!-- Viewport -->
              <div class="mermaid-viewport overflow-x-auto overflow-y-hidden max-h-[600px] py-4 flex justify-center items-center relative cursor-grab active:cursor-grabbing select-none scrollbar-thin">
                <div class="mermaid-canvas transition-transform duration-200 ease-out origin-center flex justify-center items-center min-w-full">
                  <div class="mermaid flex justify-center items-center w-full" id="${uniqueId}" data-chart="${encodedChart}"></div>
                </div>
              </div>

              <!-- Card Subtitle / Hint -->
              <div class="mt-3 pt-2.5 border-t border-neutral-100 flex items-center justify-between text-[11px] font-mono text-neutral-400">
                <span class="flex items-center gap-1.5">
                  <span class="w-1.5 h-1.5 rounded-full bg-neutral-400"></span>
                  <span>Use zoom controls or scroll to pan</span>
                </span>
                <span class="hidden sm:inline">Click &nearr; to expand fullscreen</span>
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

  // Wait for web fonts (Plus Jakarta Sans) so Mermaid computes accurate text bounding boxes
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready
    } catch {
      // Continue if fonts API fails
    }
  }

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

      const svgEl = el.querySelector('svg')
      if (svgEl) {
        svgEl.style.overflow = 'visible'
        svgEl.style.maxWidth = '100%'
        svgEl.style.height = 'auto'
      }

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

  setupMermaidInteractivity()
}

function setupMermaidInteractivity() {
  document.querySelectorAll<HTMLElement>('.mermaid-card').forEach((card) => {
    if (card.getAttribute('data-interactive')) return
    card.setAttribute('data-interactive', 'true')

    let scale = 1.0
    const canvas = card.querySelector<HTMLElement>('.mermaid-canvas')
    const badge = card.querySelector<HTMLElement>('.mermaid-zoom-badge')
    const zoomInBtn = card.querySelector<HTMLElement>('.mermaid-zoom-in')
    const zoomOutBtn = card.querySelector<HTMLElement>('.mermaid-zoom-out')
    const resetBtn = card.querySelector<HTMLElement>('.mermaid-zoom-reset')
    const fullscreenBtn = card.querySelector<HTMLElement>('.mermaid-fullscreen-trigger')
    const viewport = card.querySelector<HTMLElement>('.mermaid-viewport')

    const setScale = (newScale: number) => {
      scale = Math.min(2.5, Math.max(0.5, Math.round(newScale * 100) / 100))
      if (canvas) {
        canvas.style.transform = `scale(${scale})`
      }
      if (badge) {
        badge.textContent = `${Math.round(scale * 100)}%`
      }
    }

    zoomInBtn?.addEventListener('click', (e) => {
      e.stopPropagation()
      setScale(scale + 0.2)
    })

    zoomOutBtn?.addEventListener('click', (e) => {
      e.stopPropagation()
      setScale(scale - 0.2)
    })

    resetBtn?.addEventListener('click', (e) => {
      e.stopPropagation()
      setScale(1.0)
    })

    fullscreenBtn?.addEventListener('click', (e) => {
      e.stopPropagation()
      const svg = card.querySelector('.mermaid svg')
      if (svg) {
        openMermaidModal(svg.outerHTML)
      }
    })

    // Drag to pan in viewport
    let isDown = false
    let startX = 0
    let scrollLeft = 0

    viewport?.addEventListener('mousedown', (e) => {
      if ((e.target as HTMLElement).closest('button')) return
      isDown = true
      viewport.classList.add('cursor-grabbing')
      startX = e.pageX - viewport.offsetLeft
      scrollLeft = viewport.scrollLeft
    })

    viewport?.addEventListener('mouseleave', () => {
      isDown = false
      viewport.classList.remove('cursor-grabbing')
    })

    viewport?.addEventListener('mouseup', () => {
      isDown = false
      viewport.classList.remove('cursor-grabbing')
    })

    viewport?.addEventListener('mousemove', (e) => {
      if (!isDown) return
      e.preventDefault()
      const x = e.pageX - viewport.offsetLeft
      const walk = (x - startX) * 1.5
      viewport.scrollLeft = scrollLeft - walk
    })
  })
}

function openMermaidModal(svgContent: string) {
  document.getElementById('mermaid-fullscreen-modal')?.remove()

  const modal = document.createElement('div')
  modal.id = 'mermaid-fullscreen-modal'
  modal.className =
    'fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-md flex flex-col p-3 sm:p-6 md:p-8'
  modal.setAttribute('role', 'dialog')
  modal.setAttribute('aria-modal', 'true')
  modal.setAttribute('aria-label', 'Mermaid Architecture Inspection')

  let modalScale = 1.0

  modal.innerHTML = `
    <div class="relative w-full h-full max-w-6xl mx-auto bg-white rounded-2xl md:rounded-3xl border border-neutral-200 shadow-2xl flex flex-col overflow-hidden">
      <!-- Modal Header -->
      <div class="flex items-center justify-between px-5 py-3.5 sm:px-6 sm:py-4 border-b border-neutral-200 bg-[#FAFAFA]">
        <div class="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-500">
          <span class="w-2 h-2 rounded-full bg-neutral-950"></span>
          <span class="font-bold text-neutral-950">Architecture Diagram &bull; Fullscreen Inspection</span>
        </div>

        <div class="flex items-center gap-2">
          <!-- Zoom Controls -->
          <div class="flex items-center gap-1 bg-white border border-neutral-200 rounded-lg p-0.5 shadow-xs">
            <button type="button" id="modal-zoom-out" class="w-8 h-8 rounded-md flex items-center justify-center text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 transition-colors cursor-pointer text-base font-bold" title="Zoom Out">&minus;</button>
            <span id="modal-zoom-badge" class="text-xs font-mono px-2 min-w-[50px] text-center text-neutral-700 select-none">100%</span>
            <button type="button" id="modal-zoom-in" class="w-8 h-8 rounded-md flex items-center justify-center text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 transition-colors cursor-pointer text-base font-bold" title="Zoom In">+</button>
            <button type="button" id="modal-zoom-reset" class="w-8 h-8 rounded-md flex items-center justify-center text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 transition-colors cursor-pointer text-xs" title="Reset Zoom">&#8634;</button>
          </div>

          <button
            type="button"
            id="modal-close-btn"
            class="w-8 h-8 rounded-full border border-neutral-200 bg-white hover:border-neutral-950 text-neutral-600 hover:text-neutral-950 flex items-center justify-center transition-colors cursor-pointer ml-2"
            aria-label="Close Fullscreen"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Modal Body (Pan & Zoomable) -->
      <div id="modal-viewport" class="flex-1 overflow-auto p-4 sm:p-8 flex items-center justify-center cursor-grab active:cursor-grabbing select-none bg-[#FAFAFA]/50 scrollbar-thin">
        <div id="modal-canvas" class="transition-transform duration-150 origin-center flex items-center justify-center min-w-full min-h-full">
          ${svgContent}
        </div>
      </div>

      <!-- Modal Footer -->
      <div class="px-5 py-3 sm:px-6 border-t border-neutral-200 bg-white flex items-center justify-between text-xs font-mono text-neutral-400">
        <span>Drag to pan &bull; Press ESC to close</span>
        <span class="hidden sm:inline">High Resolution Vector Flow</span>
      </div>
    </div>
  `

  document.body.appendChild(modal)
  const prevOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'

  const modalCanvas = modal.querySelector<HTMLElement>('#modal-canvas')
  const modalBadge = modal.querySelector<HTMLElement>('#modal-zoom-badge')
  const modalZoomIn = modal.querySelector<HTMLElement>('#modal-zoom-in')
  const modalZoomOut = modal.querySelector<HTMLElement>('#modal-zoom-out')
  const modalZoomReset = modal.querySelector<HTMLElement>('#modal-zoom-reset')
  const modalClose = modal.querySelector<HTMLElement>('#modal-close-btn')
  const modalViewport = modal.querySelector<HTMLElement>('#modal-viewport')

  const updateModalScale = (newScale: number) => {
    modalScale = Math.min(3.5, Math.max(0.4, Math.round(newScale * 100) / 100))
    if (modalCanvas) modalCanvas.style.transform = `scale(${modalScale})`
    if (modalBadge) modalBadge.textContent = `${Math.round(modalScale * 100)}%`
  }

  modalZoomIn?.addEventListener('click', () => updateModalScale(modalScale + 0.25))
  modalZoomOut?.addEventListener('click', () => updateModalScale(modalScale - 0.25))
  modalZoomReset?.addEventListener('click', () => updateModalScale(1.0))

  const closeModal = () => {
    modal.remove()
    document.body.style.overflow = prevOverflow
    document.removeEventListener('keydown', handleEsc)
  }

  const handleEsc = (e: KeyboardEvent) => {
    if (e.key === 'Escape') closeModal()
  }

  modalClose?.addEventListener('click', closeModal)
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal()
  })
  document.addEventListener('keydown', handleEsc)

  // Drag to pan inside modal
  let isDown = false
  let startX = 0
  let startY = 0
  let scrollLeft = 0
  let scrollTop = 0

  modalViewport?.addEventListener('mousedown', (e) => {
    isDown = true
    modalViewport.classList.add('cursor-grabbing')
    startX = e.pageX - modalViewport.offsetLeft
    startY = e.pageY - modalViewport.offsetTop
    scrollLeft = modalViewport.scrollLeft
    scrollTop = modalViewport.scrollTop
  })

  modalViewport?.addEventListener('mouseleave', () => {
    isDown = false
    modalViewport?.classList.remove('cursor-grabbing')
  })

  modalViewport?.addEventListener('mouseup', () => {
    isDown = false
    modalViewport?.classList.remove('cursor-grabbing')
  })

  modalViewport?.addEventListener('mousemove', (e) => {
    if (!isDown || !modalViewport) return
    e.preventDefault()
    const x = e.pageX - modalViewport.offsetLeft
    const y = e.pageY - modalViewport.offsetTop
    modalViewport.scrollLeft = scrollLeft - (x - startX) * 1.5
    modalViewport.scrollTop = scrollTop - (y - startY) * 1.5
  })
}
