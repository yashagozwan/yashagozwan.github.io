<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ArrowLeftIcon,
  ArrowUpIcon,
  BookOpenIcon,
  ClockIcon,
  ShareIcon,
} from '@heroicons/vue/24/outline'
import TableOfContents from '@/components/tips/TableOfContents.vue'
import { DESIGN_PATTERNS_ARTICLE_EN } from '@/data/tipsRegistry'
import { renderAllMermaidDiagrams, renderMarkdown } from '@/services/markdownService'
import { trackSelectContent } from '@/utils/analytics'

const article = DESIGN_PATTERNS_ARTICLE_EN

const activeSectionId = ref<string>(article.sections[0]?.id || '')
const readingProgress = ref<number>(0)
const showBackToTop = ref<boolean>(false)
const articleContentRef = ref<HTMLElement | null>(null)
const copyToastMessage = ref<string>('')

// Render markdown to HTML dynamically
const renderedHtml = computed(() => {
  return renderMarkdown(article.fullMarkdown).html
})

// Handle scroll for progress bar, active TOC, and back-to-top
function handleScroll() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  readingProgress.value = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0
  showBackToTop.value = scrollTop > 400

  // Scroll spy for active section
  const sectionIds = article.sections.map((s) => s.id)
  let currentActive = sectionIds[0]

  if (window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 100) {
    currentActive = sectionIds[sectionIds.length - 1]
  } else {
    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el) {
        const top = el.getBoundingClientRect().top
        if (top <= 200) {
          currentActive = id
        }
      }
    }
  }

  activeSectionId.value = currentActive
}

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (el) {
    const yOffset = -110
    const y = el.getBoundingClientRect().top + (window.scrollY || document.documentElement.scrollTop) + yOffset
    window.scrollTo({ top: y, behavior: 'smooth' })
    activeSectionId.value = id
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// Copy code button handler (delegated)
function handleContentClick(e: MouseEvent) {
  const target = (e.target as HTMLElement).closest('.copy-code-btn') as HTMLButtonElement | null
  if (!target) return

  const encodedCode = target.getAttribute('data-code')
  if (!encodedCode) return

  const rawCode = decodeURIComponent(encodedCode)
  navigator.clipboard.writeText(rawCode).then(() => {
    const textEl = target.querySelector('.copy-text')
    if (textEl) {
      const prev = textEl.textContent
      textEl.textContent = 'Copied!'
      target.classList.add('text-emerald-400')
      setTimeout(() => {
        textEl.textContent = prev
        target.classList.remove('text-emerald-400')
      }, 2000)
    }
  })
}

function handleShare() {
  if (navigator.share) {
    navigator
      .share({
        title: article.title,
        text: article.subtitle,
        url: window.location.href,
      })
      .catch(() => {})
  } else {
    navigator.clipboard.writeText(window.location.href).then(() => {
      copyToastMessage.value = 'Link copied to clipboard!'
      setTimeout(() => {
        copyToastMessage.value = ''
      }, 2500)
    })
  }
}

onMounted(async () => {
  window.scrollTo({ top: 0, behavior: 'instant' })
  window.addEventListener('scroll', handleScroll, { passive: true })
  document.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()

  // Initialize Mermaid diagrams after DOM render
  await nextTick()
  await renderAllMermaidDiagrams()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div class="bg-white text-neutral-950 font-sans antialiased selection:bg-neutral-950 selection:text-white min-h-screen flex flex-col">
    <!-- Top Reading Progress Indicator -->
    <div
      class="fixed top-0 left-0 h-1 bg-neutral-950 z-50 transition-all duration-150"
      :style="{ width: `${readingProgress}%` }"
      aria-hidden="true"
    ></div>

    <!-- Minimalist Top Header -->
    <header class="w-full border-b border-neutral-200 bg-white/90 backdrop-blur-md sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div class="flex items-center gap-4">
          <RouterLink
            to="/tips"
            class="group inline-flex items-center gap-2 text-xs font-semibold text-neutral-500 hover:text-neutral-950 transition-colors uppercase tracking-[0.18em]"
            @click="trackSelectContent('button', 'Design Patterns Back to Tips')"
          >
            <ArrowLeftIcon class="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Back to Tips</span>
          </RouterLink>

          <span class="text-neutral-300 hidden sm:inline">&bull;</span>

          <RouterLink
            to="/"
            class="text-xs text-neutral-400 hover:text-neutral-950 transition-colors hidden sm:inline"
          >
            Portfolio
          </RouterLink>
        </div>

        <!-- Header Actions & Meta -->
        <div class="flex items-center gap-3">
          <div class="hidden sm:inline-flex items-center gap-2 text-xs font-mono text-neutral-400 uppercase tracking-widest">
            <span>{{ article.category }}</span>
            <span class="text-neutral-300">&bull;</span>
            <span>{{ article.readTime }}</span>
          </div>

          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-neutral-200 text-xs font-mono text-neutral-600 hover:text-neutral-950 hover:border-neutral-950 transition-all cursor-pointer"
            @click="handleShare"
          >
            <ShareIcon class="w-3.5 h-3.5" />
            <span class="hidden sm:inline">Share</span>
          </button>
        </div>
      </div>
    </header>

    <!-- Main Documentation Layout (Sidebar TOC + Article Content) -->
    <div class="flex-1 max-w-7xl mx-auto px-6 py-8 md:py-14 w-full">
      <!-- Article Header Showcase -->
      <section class="mb-12 pb-10 border-b border-neutral-200 space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="flex flex-wrap items-center gap-3 text-xs font-mono">
            <span class="px-2.5 py-1 rounded-full bg-neutral-950 text-white font-bold uppercase tracking-wider text-[10px]">
              {{ article.badge }}
            </span>
            <span class="text-neutral-400 uppercase tracking-[0.2em]">
              {{ article.category }}
            </span>
            <span class="text-neutral-300">&bull;</span>
            <span class="text-neutral-500 flex items-center gap-1">
              <ClockIcon class="w-3.5 h-3.5" />
              <span>{{ article.readTime }}</span>
            </span>
          </div>
        </div>

        <h1 class="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-950 tracking-tight leading-[1.1]">
          {{ article.title }}
        </h1>

        <p class="font-serif italic text-lg sm:text-xl text-neutral-600 leading-relaxed max-w-3xl">
          {{ article.subtitle }}
        </p>

        <!-- Sources Attribution Badge Pill -->
        <div class="flex flex-wrap items-center gap-2 pt-2">
          <span class="text-xs font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5 mr-2">
            <BookOpenIcon class="w-4 h-4 text-neutral-600" />
            <span>References &amp; Libraries:</span>
          </span>
          <span
            v-for="(src, idx) in article.sources"
            :key="idx"
            class="text-xs font-medium text-neutral-800 bg-[#FAFAFA] border border-neutral-200 px-3 py-1 rounded-full"
          >
            {{ src }}
          </span>
        </div>
      </section>

      <!-- Two-Column Editorial Grid -->
      <div class="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
        <!-- 1. Left Table of Contents Sidebar -->
        <TableOfContents
          :sections="article.sections"
          :active-section-id="activeSectionId"
          :topic-title="'Design Patterns in Dart'"
          :reference-title="'Pattern Reference'"
          :reference-text="'Synthesized from Gang of Four (GoF 1994) & Refactoring.Guru (Alexander Shvets).'"
          @select-section="scrollToSection"
        />

        <!-- 2. Main Article Body Container -->
        <main
          ref="articleContentRef"
          class="flex-1 max-w-3xl lg:max-w-4xl min-w-0 prose-neutral"
          @click="handleContentClick"
        >
          <!-- Dynamic Markdown Content with Syntax Highlighting & Mermaid -->
          <div
            class="article-markdown-body space-y-6"
            v-html="renderedHtml"
          ></div>

          <!-- Bottom Navigation / Next Steps -->
          <div class="mt-16 pt-8 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span class="text-xs font-mono text-neutral-400 uppercase tracking-widest block mb-1">
                Engineering Knowledge Base
              </span>
              <p class="text-sm font-semibold text-neutral-900">
                Want to explore SOLID Principles or Injectable Dependency Injection in Flutter?
              </p>
            </div>

            <div class="flex items-center gap-3 shrink-0">
              <RouterLink
                to="/tips/solid-principles"
                class="px-5 py-2.5 border border-neutral-200 hover:border-neutral-950 text-neutral-950 rounded-full text-xs font-semibold uppercase tracking-widest transition-all"
              >
                SOLID Guide &rarr;
              </RouterLink>
              <RouterLink
                to="/tips/injectable-guide"
                class="px-5 py-2.5 border border-neutral-200 hover:border-neutral-950 text-neutral-950 rounded-full text-xs font-semibold uppercase tracking-widest transition-all"
              >
                Injectable Guide &rarr;
              </RouterLink>
            </div>
          </div>
        </main>
      </div>
    </div>

    <!-- Floating Back-to-Top Button -->
    <Transition name="fade">
      <button
        v-if="showBackToTop"
        type="button"
        class="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-neutral-950 text-white shadow-xl hover:bg-neutral-800 transition-all cursor-pointer border border-neutral-800"
        aria-label="Back to top"
        @click="scrollToTop"
      >
        <ArrowUpIcon class="w-4 h-4" />
      </button>
    </Transition>

    <!-- Temporary Toast Message -->
    <Transition name="fade">
      <div
        v-if="copyToastMessage"
        class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-neutral-950 text-white text-xs font-mono rounded-full shadow-2xl border border-neutral-800"
      >
        {{ copyToastMessage }}
      </div>
    </Transition>

    <!-- Minimalist Monochrome Footer -->
    <footer class="bg-neutral-950 text-white py-12 px-6 border-t border-neutral-900 mt-20">
      <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
        <p>&copy; {{ new Date().getFullYear() }} Yasha Gozwan Shuhada. Software Architecture Education.</p>
        <RouterLink to="/tips" class="hover:text-white transition-colors">
          Tips &amp; Guides &rarr;
        </RouterLink>
      </div>
    </footer>
  </div>
</template>

<style>
/* Refined Typography & Content Styling for Markdown Body */
.article-markdown-body {
  color: #27272a;
  font-size: 1.0625rem;
  line-height: 1.85;
  word-break: break-word;
}

.article-markdown-body p {
  margin-top: 1.25rem;
  margin-bottom: 1.25rem;
  color: #3f3f46;
  line-height: 1.85;
}

.article-markdown-body h2 {
  font-family: 'Outfit', sans-serif;
  font-size: 1.875rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: #09090b;
  margin-top: 3.5rem;
  margin-bottom: 1.25rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #e4e4e7;
  scroll-margin-top: 7.5rem;
}

.article-markdown-body h3 {
  font-family: 'Outfit', sans-serif;
  font-size: 1.375rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: #18181b;
  margin-top: 2.25rem;
  margin-bottom: 0.75rem;
  scroll-margin-top: 7.5rem;
}

.article-markdown-body h4 {
  font-family: 'Outfit', sans-serif;
  font-size: 1.125rem;
  font-weight: 600;
  color: #27272a;
  margin-top: 1.75rem;
  margin-bottom: 0.5rem;
}

.article-markdown-body strong {
  font-weight: 700;
  color: #09090b;
}

.article-markdown-body em {
  font-style: italic;
  color: #3f3f46;
}

.article-markdown-body ul {
  list-style-type: disc !important;
  margin-top: 1rem;
  margin-bottom: 1.25rem;
  padding-left: 1.75rem !important;
}

.article-markdown-body ol {
  list-style-type: decimal !important;
  margin-top: 1rem;
  margin-bottom: 1.25rem;
  padding-left: 1.75rem !important;
}

.article-markdown-body li {
  margin-top: 0.375rem;
  margin-bottom: 0.375rem;
  padding-left: 0.25rem;
  color: #3f3f46;
  line-height: 1.75;
}

.article-markdown-body li > ul,
.article-markdown-body li > ol {
  margin-top: 0.25rem;
  margin-bottom: 0.25rem;
}

.article-markdown-body blockquote {
  margin: 1.75rem 0;
  padding: 1.25rem 1.5rem;
  border-left: 4px solid #18181b;
  background-color: #fafafa;
  border-radius: 0 1rem 1rem 0;
}

.article-markdown-body blockquote p {
  margin: 0;
  font-family: 'Newsreader', Georgia, serif;
  font-size: 1.125rem;
  font-style: italic;
  color: #27272a;
  line-height: 1.75;
}

.article-markdown-body hr {
  margin: 3.5rem 0;
  border: 0;
  border-top: 1px solid #e4e4e7;
}

.article-markdown-body a {
  color: #09090b;
  text-decoration: underline;
  text-decoration-color: #d4d4d8;
  text-underline-offset: 4px;
  transition: text-decoration-color 0.2s ease;
}

.article-markdown-body a:hover {
  text-decoration-color: #09090b;
}

.article-markdown-body li:has(> input[type="checkbox"]) {
  list-style-type: none !important;
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  padding-left: 0 !important;
}

.article-markdown-body input[type="checkbox"] {
  margin-right: 0.5rem;
  accent-color: #18181b;
  width: 1rem;
  height: 1rem;
  border-radius: 0.25rem;
  cursor: default;
}

/* Mermaid Responsive Layout - Compact & Balanced */
.article-markdown-body .mermaid-diagram-wrapper {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  padding: 0.75rem 0.25rem;
  display: flex;
  justify-content: center;
  align-items: center;
}

.article-markdown-body .mermaid {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.article-markdown-body .mermaid svg {
  display: block;
  margin: 0 auto;
  width: 100% !important;
  max-width: 580px !important;
  max-height: 280px !important;
  height: auto !important;
  overflow: visible !important;
}

/* Tables */
.article-markdown-body table {
  width: 100%;
  display: block;
  max-width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border-collapse: separate;
  border-spacing: 0;
  margin: 2rem 0;
  border: 1px solid #e4e4e7;
  border-radius: 1rem;
  font-size: 0.875rem;
}

.article-markdown-body th {
  background-color: #f4f4f5;
  color: #09090b;
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.875rem 1.25rem;
  border-bottom: 1px solid #e4e4e7;
  white-space: nowrap;
}

.article-markdown-body td {
  padding: 1rem 1.25rem;
  border-bottom: 1px solid #f4f4f5;
  color: #3f3f46;
  line-height: 1.6;
  min-width: 120px;
}

.article-markdown-body tr:last-child td {
  border-bottom: none;
}

.article-markdown-body tr:nth-child(even) td {
  background-color: #fafafa;
}

/* Inline Code Styling */
.article-markdown-body code:not(pre code) {
  background-color: #f4f4f5;
  color: #18181b;
  padding: 0.15rem 0.4rem;
  border-radius: 0.375rem;
  font-size: 0.85em;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  border: 1px solid #e4e4e7;
}

/* Highlight.js Dark Theme customization */
.hljs-keyword,
.hljs-selector-tag,
.hljs-subst {
  color: #93c5fd;
  font-weight: 600;
}
.hljs-string,
.hljs-title,
.hljs-section,
.hljs-attribute,
.hljs-literal,
.hljs-template-tag,
.hljs-template-variable,
.hljs-type {
  color: #86efac;
}
.hljs-comment,
.hljs-quote,
.hljs-deletion,
.hljs-meta {
  color: #71717a;
  font-style: italic;
}
.hljs-number,
.hljs-regexp,
.hljs-link {
  color: #fca5a5;
}
.hljs-variable,
.hljs-params {
  color: #fde047;
}
.hljs-built_in,
.hljs-class .hljs-title {
  color: #67e8f9;
}
</style>
