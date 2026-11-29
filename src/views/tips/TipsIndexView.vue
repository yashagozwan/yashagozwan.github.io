<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpenIcon,
  ClockIcon,
  SparklesIcon,
} from '@heroicons/vue/24/outline'
import { TIPS_ARTICLES } from '@/data/tipsRegistry'
import { trackSelectContent } from '@/utils/analytics'

const selectedCategory = ref<string>('All')
const categories = ['All', 'Software Architecture', 'Dart & Flutter']

const filteredArticles = computed(() => {
  if (selectedCategory.value === 'All') return TIPS_ARTICLES
  return TIPS_ARTICLES.filter(
    (a) => a.category === selectedCategory.value || a.tags.includes(selectedCategory.value)
  )
})

onMounted(() => {
  window.scrollTo({ top: 0, behavior: 'instant' })
})
</script>

<template>
  <div class="bg-white text-neutral-950 font-sans antialiased selection:bg-neutral-950 selection:text-white min-h-screen flex flex-col">
    <!-- Minimalist Top Header -->
    <header class="w-full border-b border-neutral-200 bg-white/90 backdrop-blur-md sticky top-0 z-40">
      <div class="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
        <RouterLink
          to="/"
          class="group inline-flex items-center gap-2.5 text-xs font-semibold text-neutral-500 hover:text-neutral-950 transition-colors uppercase tracking-[0.18em]"
          @click="trackSelectContent('button', 'Tips Index Back to Portfolio')"
        >
          <ArrowLeftIcon class="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
          <span>Back to Portfolio</span>
        </RouterLink>

        <div class="flex items-center gap-3 text-xs font-mono text-neutral-400 uppercase tracking-widest">
          <span>04 / Knowledge Base</span>
          <span class="text-neutral-300">&bull;</span>
          <span>Tips &amp; Guides</span>
        </div>
      </div>
    </header>

    <!-- Main Content Container -->
    <main class="flex-1 max-w-5xl mx-auto px-6 py-14 md:py-20 w-full space-y-16">
      <!-- Section Hero Header -->
      <section class="max-w-3xl space-y-5">
        <div class="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-neutral-400">
          <span class="w-2 h-2 rounded-full bg-blue-600"></span>
          <span>Engineering Knowledge Base</span>
        </div>

        <h1 class="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-neutral-950 tracking-tight leading-[1.08]">
          Software Engineering <span class="font-serif italic font-normal">Tips &amp; Guides</span>
        </h1>

        <p class="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
          A curated collection of technical guides, architectural blueprints, and software engineering insights for building resilient, testable, and maintainable systems.
        </p>

        <!-- Category Pills Filter -->
        <div class="flex flex-wrap items-center gap-2 pt-2">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-all cursor-pointer"
            :class="
              selectedCategory === cat
                ? 'bg-neutral-950 text-white shadow-xs'
                : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600 hover:text-blue-600'
            "
            @click="selectedCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
      </section>

      <!-- Articles List -->
      <section class="space-y-8">
        <div class="flex items-center justify-between text-xs font-mono text-neutral-400 uppercase tracking-widest pb-3 border-b border-neutral-200">
          <span class="flex items-center gap-2">
            <SparklesIcon class="w-4 h-4 text-blue-600" />
            <span>Educational Guides ({{ filteredArticles.length }})</span>
          </span>
          <span>Industry Best Practices</span>
        </div>

        <div
          v-for="article in filteredArticles"
          :key="article.slug"
          class="rounded-3xl border border-neutral-200 bg-[#FAFAFA] p-7 sm:p-10 lg:p-12 hover:border-neutral-950 transition-all duration-300 shadow-xs hover:shadow-md group flex flex-col justify-between"
        >
          <div class="space-y-6">
            <!-- Article Meta Header -->
            <div class="flex flex-wrap items-center justify-between gap-4">
              <div class="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span
                  class="px-3 py-1 rounded-full text-white font-bold uppercase tracking-wider text-[10px]"
                  :class="
                    article.slug === 'solid-principles'
                      ? 'bg-blue-600'
                      : article.slug === 'injectable-guide'
                        ? 'bg-emerald-600'
                        : article.slug === 'stream-guide'
                          ? 'bg-emerald-600'
                          : 'bg-amber-600'
                  "
                >
                  {{ article.badge }}
                </span>
                <span class="text-neutral-500 font-semibold uppercase tracking-wider">
                  {{ article.category }}
                </span>
                <span class="text-neutral-300">&bull;</span>
                <span class="text-neutral-500 flex items-center gap-1.5">
                  <ClockIcon class="w-3.5 h-3.5" />
                  <span>{{ article.readTime }}</span>
                </span>
              </div>

              <span class="text-xs font-mono text-neutral-400 hidden sm:inline">
                {{ article.publishedAt }}
              </span>
            </div>

            <!-- Title & Subtitle -->
            <div class="space-y-2">
              <RouterLink
                :to="`/tips/${article.slug}`"
                class="block group-hover:text-blue-600 transition-colors"
              >
                <h2 class="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-neutral-950 tracking-tight leading-tight">
                  {{ article.title }}
                </h2>
              </RouterLink>

              <p class="font-serif italic text-base sm:text-lg text-neutral-600 leading-relaxed">
                {{ article.subtitle }}
              </p>
            </div>

            <!-- Description Paragraph -->
            <p class="text-sm sm:text-base text-neutral-600 leading-relaxed font-sans">
              {{ article.description }}
            </p>

            <!-- Book Sources / Reference Pills -->
            <div class="p-5 rounded-2xl bg-white border border-neutral-200/90 space-y-2">
              <div class="text-[11px] font-mono uppercase tracking-widest text-amber-600 font-bold flex items-center gap-2">
                <BookOpenIcon class="w-4 h-4 text-amber-600" />
                <span>References &amp; Theoretical Foundations:</span>
              </div>
              <ul class="text-xs text-neutral-700 space-y-1 font-mono">
                <li v-for="(src, idx) in article.sources" :key="idx" class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-500/70"></span>
                  <span>{{ src }}</span>
                </li>
              </ul>
            </div>

            <!-- Tags -->
            <div class="flex flex-wrap gap-2 pt-2">
              <span
                v-for="tag in article.tags"
                :key="tag"
                class="text-[11px] font-mono text-neutral-600 bg-neutral-100 px-3 py-1 rounded-full border border-neutral-200 hover:border-blue-300 hover:text-blue-700 transition-colors"
              >
                #{{ tag }}
              </span>
            </div>
          </div>

          <!-- Bottom Action -->
          <div class="mt-8 pt-6 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span class="text-xs font-mono text-neutral-400">
              {{ article.sections.length }} Chapters &bull; Includes Mermaid Diagrams &amp; Dart Code
            </span>

            <RouterLink
              :to="`/tips/${article.slug}`"
              class="inline-flex items-center justify-center gap-2 px-6 py-3 bg-neutral-950 hover:bg-blue-600 text-white rounded-full text-xs font-semibold uppercase tracking-widest transition-all group-hover:shadow-md"
              @click="trackSelectContent('button', `Tips Index Open ${article.slug}`)"
            >
              <span>Explore Full Guide</span>
              <ArrowRightIcon class="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </RouterLink>
          </div>
        </div>
      </section>
    </main>

    <!-- Minimalist Monochrome Footer -->
    <footer class="bg-neutral-950 text-white py-12 px-6 border-t border-neutral-900 mt-20">
      <div class="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
        <p>&copy; {{ new Date().getFullYear() }} Yasha Gozwan Shuhada. Engineering Knowledge Base.</p>
        <RouterLink to="/" class="hover:text-white transition-colors">
          Portfolio &rarr;
        </RouterLink>
      </div>
    </footer>
  </div>
</template>
