<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import Navbar from '@/components/Navbar.vue'
import LearningPathTimeline from '@/components/LearningPathTimeline.vue'
import CertificateCarousel from '@/components/CertificateCarousel.vue'
import IdeasNoticeModal from '@/components/IdeasNoticeModal.vue'
import HighlightDetailModal from '@/components/HighlightDetailModal.vue'
import ProjectDetailModal from '@/components/ProjectDetailModal.vue'
import {
  ACADEMIC_EDUCATION,
  BOOTCAMPS,
  CORE_STACK_ITEMS,
  ENGINEERING_HIGHLIGHTS,
  FREELANCE_EXPERIENCES,
  MAIN_EXPERIENCES,
  PROJECTS,
  STATS,
} from '@/data/portfolio'
import { IDEAS_COLLECTION } from '@/data/ideas'
import type { EngineeringHighlight, IdeaDocument, ProjectItem, SkillCategory } from '@/types/portfolio'
import { initScrollDepthTracking, trackSelectContent } from '@/utils/analytics'
import {
  subscribeJyashHomeVisibility,
  getCachedJyashHomeVisibility,
} from '@/services/siteSettingsService'
import { ChevronLeftIcon, ChevronRightIcon, ClockIcon } from '@heroicons/vue/24/outline'
import { TIPS_ARTICLES } from '@/data/tipsRegistry'

const isIdeasModalOpen = ref(false)
const activeHighlight = ref<EngineeringHighlight | null>(null)
const activeProject = ref<ProjectItem | null>(null)
const selectedSkillCategory = ref<SkillCategory>('All')

let lastHighlightTrigger: HTMLElement | null = null
let lastProjectTrigger: HTMLElement | null = null

const skillCategories: SkillCategory[] = [
  'All',
  'Mobile',
  'Architecture & DevOps',
  'Web',
  'Backend & Cloud',
  'AI & Design',
]

const filteredSkills = computed(() => {
  if (selectedSkillCategory.value === 'All') {
    return CORE_STACK_ITEMS
  }
  return CORE_STACK_ITEMS.filter((item) => item.category === selectedSkillCategory.value)
})

const featuredProjects = computed(() => PROJECTS.filter((p) => p.featured))
const otherProjects = computed(() => PROJECTS.filter((p) => !p.featured))
const liveIdeas = ref<IdeaDocument[]>(IDEAS_COLLECTION)
const featuredIdea = computed(() => liveIdeas.value.find((i) => i.featured) || liveIdeas.value[0])

function openIdeasModal(analyticsLabel?: string) {
  if (analyticsLabel) {
    trackSelectContent('button', analyticsLabel)
  }
  isIdeasModalOpen.value = true
}

function openHighlight(item: EngineeringHighlight, event: Event) {
  lastHighlightTrigger = event.currentTarget as HTMLElement
  activeHighlight.value = item
  trackSelectContent('highlight', `Engineering Highlight: ${item.title}`)
}

function closeHighlight() {
  activeHighlight.value = null
  if (lastHighlightTrigger) {
    lastHighlightTrigger.focus()
    lastHighlightTrigger = null
  }
}

function openProject(project: ProjectItem, event: Event) {
  lastProjectTrigger = event.currentTarget as HTMLElement
  activeProject.value = project
  trackSelectContent('project', `Project Case Study: ${project.title}`)
}

function closeProject() {
  activeProject.value = null
  if (lastProjectTrigger) {
    lastProjectTrigger.focus()
    lastProjectTrigger = null
  }
}

function handleProfileImgError(e: Event) {
  const target = e.target as HTMLImageElement
  target.src = 'https://ui-avatars.com/api/?name=Yasha+Gozwan&size=512&background=171717&color=ffffff'
}

let cleanupScrollTracking: (() => void) | null = null
let cleanupJyashSetting: (() => void) | null = null
const isJyashSectionEnabled = ref(getCachedJyashHomeVisibility())
const tipsSectionNumber = computed(() => (isJyashSectionEnabled.value ? '06' : '05'))
const beyondSectionNumber = computed(() => (isJyashSectionEnabled.value ? '07' : '06'))

// Tips Horizontal Carousel Controls & Maximum 5 Featured Cards
const tipsCarouselRef = ref<HTMLElement | null>(null)
const tipsScrollAmount = 380

function scrollTipsPrev() {
  tipsCarouselRef.value?.scrollBy({ left: -tipsScrollAmount, behavior: 'smooth' })
}

function scrollTipsNext() {
  tipsCarouselRef.value?.scrollBy({ left: tipsScrollAmount, behavior: 'smooth' })
}

// Display at most 5 featured cards in the horizontal track
const featuredTips = computed(() => TIPS_ARTICLES.slice(0, 5))

const beyondCarouselRef = ref<HTMLElement | null>(null)
const beyondScrollAmount = 360

function scrollBeyondPrev() {
  beyondCarouselRef.value?.scrollBy({ left: -beyondScrollAmount, behavior: 'smooth' })
}

function scrollBeyondNext() {
  beyondCarouselRef.value?.scrollBy({ left: beyondScrollAmount, behavior: 'smooth' })
}

onMounted(async () => {
  cleanupScrollTracking = initScrollDepthTracking()
  cleanupJyashSetting = subscribeJyashHomeVisibility((enabled) => {
    isJyashSectionEnabled.value = enabled
  })
})

onUnmounted(() => {
  if (cleanupScrollTracking) {
    cleanupScrollTracking()
  }
  if (cleanupJyashSetting) {
    cleanupJyashSetting()
  }
})
</script>

<template>
  <div class="bg-white text-neutral-950 font-sans antialiased selection:bg-neutral-950 selection:text-white overflow-x-hidden">
    <!-- Minimalist Navigation -->
    <Navbar @open-ideas-modal="openIdeasModal()" />

    <!-- YANG: Hero Section (Crisp White Editorial) -->
    <section class="pt-36 pb-20 md:pt-44 md:pb-28 px-6">
      <div class="max-w-5xl mx-auto">
        <!-- Status & Role Indicator -->
        <div class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-neutral-100/80 border border-neutral-200/80 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600 mb-8">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Mobile Engineer &mdash; Flutter &amp; Native iOS / Android</span>
        </div>

        <!-- Editorial Headline -->
        <h1
          class="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-neutral-950 leading-[1.08] max-w-4xl mb-8"
        >
          Engineering quiet,
          <span class="font-serif italic font-normal text-blue-600">resilient</span>
          mobile applications.
        </h1>

        <!-- Clear Purpose Statement -->
        <p class="text-lg md:text-xl text-neutral-600 font-normal max-w-2xl leading-relaxed mb-10">
          I'm <strong class="text-neutral-950 font-semibold">Yasha Gozwan Shuhada</strong>. With over 4 years of
          production experience across fintech and enterprise ecosystems, I architect scalable mobile applications built
          on Clean Architecture, Domain-Driven Design, and native platform integration.
        </p>

        <!-- High-Contrast Actions -->
        <div class="flex flex-wrap items-center gap-3.5 mb-20">
          <a
            href="#projects"
            class="px-7 py-3.5 bg-neutral-950 hover:bg-blue-600 text-white rounded-full text-xs font-semibold uppercase tracking-widest transition-all shadow-xs hover:shadow-md"
            @click="trackSelectContent('button', 'Hero View My Work')"
          >
            Selected Work
          </a>
          <a
            href="https://1drv.ms/w/c/3a9078387366ac10/IQDvgYAtuqWsQob5YH9n7O-xAZACWNW0mJR8rGJ-OCwm6AA?e=ZjleGe"
            target="_blank"
            rel="noopener noreferrer"
            class="px-7 py-3.5 bg-white border border-neutral-300 hover:border-neutral-950 text-neutral-950 rounded-full text-xs font-semibold uppercase tracking-widest transition-all"
            @click="trackSelectContent('button', 'Hero Preview Full CV')"
          >
            Curriculum Vitae &nearr;
          </a>
          <a
            href="https://github.com/yashagozwan"
            target="_blank"
            rel="noopener noreferrer"
            class="px-6 py-3.5 text-neutral-500 hover:text-neutral-950 text-xs font-semibold uppercase tracking-widest transition-colors"
            @click="trackSelectContent('button', 'Hero GitHub Profile')"
          >
            GitHub &nearr;
          </a>
          <a
            href="https://www.linkedin.com/in/yasha-gozwan-shuhada-b924a699/"
            target="_blank"
            rel="noopener noreferrer"
            class="px-4 py-3.5 text-neutral-500 hover:text-neutral-950 text-xs font-semibold uppercase tracking-widest transition-colors"
            @click="trackSelectContent('button', 'Hero LinkedIn Profile')"
          >
            LinkedIn &nearr;
          </a>
        </div>

        <!-- Architectural Metrics Hairline Bar -->
        <div class="border-y border-neutral-200 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div v-for="stat in STATS" :key="stat.label">
            <div class="font-display font-bold text-3xl md:text-4xl text-neutral-950 tracking-tight mb-1">
              {{ stat.value }}
            </div>
            <div class="text-[11px] font-semibold text-neutral-400 uppercase tracking-[0.18em]">
              {{ stat.label }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 01 / ABOUT & CORE STACK (Yang — White) -->
    <section id="about" class="py-20 md:py-28 px-6">
      <div class="max-w-5xl mx-auto">
        <!-- Section Index Header -->
        <div class="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 mb-12">
          <span>01</span>
          <span class="w-8 h-px bg-neutral-300"></span>
          <span>Profile &amp; Capabilities</span>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <!-- Left: Monochrome Architectural Portrait -->
          <div class="lg:col-span-4">
            <div class="aspect-[4/5] rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200 mb-4">
              <img
                src="/images/yasha.png"
                alt="Yasha Gozwan Shuhada"
                loading="lazy"
                class="w-full h-full object-cover object-center grayscale contrast-105 hover:grayscale-0 transition-all duration-700"
                @error="handleProfileImgError"
              />
            </div>
            <div class="flex items-center justify-between text-xs text-neutral-500 pt-1">
              <span>Jakarta, Indonesia</span>
              <RouterLink
                to="/bio"
                class="font-semibold text-neutral-950 hover:underline underline-offset-4"
              >
                Full Biography &rarr;
              </RouterLink>
            </div>
          </div>

          <!-- Right: Engineering Narrative & Stack -->
          <div class="lg:col-span-8 space-y-10">
            <div>
              <h2 class="font-display text-3xl md:text-4xl font-bold text-neutral-950 tracking-tight leading-snug mb-6">
                Focused on architectural clarity, long-term maintainability, and native-grade performance.
              </h2>
              <p class="text-base md:text-lg text-neutral-600 leading-relaxed mb-4">
                I specialize in <strong class="text-neutral-950 font-semibold">Flutter</strong> and native
                <strong class="text-neutral-950 font-semibold">iOS / Android</strong> development. My daily work
                revolves around translating complex fintech and enterprise requirements into clean, testable layers
                using Bloc, Domain-Driven Design (DDD), and custom MethodChannel bridges.
              </p>
              <p class="text-base text-neutral-500 leading-relaxed">
                Collaborating within Agile Scrum teams alongside QA, backend, and product engineers, I prioritize
                predictable delivery and software that remains effortless to scale.
              </p>
            </div>

            <!-- Core Technical Stack -->
            <div class="pt-8 border-t border-neutral-200">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <h3 class="text-xs font-bold uppercase tracking-[0.2em] text-neutral-950">
                  Technical Stack
                </h3>
                <span class="text-xs text-neutral-400 font-mono">
                  {{ filteredSkills.length }} / {{ CORE_STACK_ITEMS.length }} technologies
                </span>
              </div>

              <!-- Monochrome Category Filter Tabs -->
              <div class="flex flex-wrap gap-1.5 mb-6">
                <button
                  v-for="cat in skillCategories"
                  :key="cat"
                  type="button"
                  class="px-3.5 py-1.5 rounded-full text-xs font-medium transition-all"
                  :class="
                    selectedSkillCategory === cat
                      ? 'bg-neutral-950 text-white'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-950'
                  "
                  @click="selectedSkillCategory = cat"
                >
                  {{ cat }}
                </button>
              </div>

              <!-- Skills Hairline Pills -->
              <TransitionGroup name="skill-list" tag="div" class="flex flex-wrap gap-2">
                <span
                  v-for="skill in filteredSkills"
                  :key="skill.name"
                  class="px-3.5 py-1.5 bg-white border border-neutral-200 rounded-full text-xs font-medium text-neutral-800 hover:border-neutral-950 transition-colors cursor-default"
                >
                  {{ skill.name }}
                </span>
              </TransitionGroup>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 02 / EXPERIENCE (Yang — Editorial Ledger) -->
    <section id="experience" class="py-20 md:py-28 px-6 border-t border-neutral-200 bg-[#FAFAFA]">
      <div class="max-w-5xl mx-auto">
        <!-- Section Header -->
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16">
          <div>
            <div class="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 mb-4">
              <span>02</span>
              <span class="w-8 h-px bg-neutral-300"></span>
              <span>Career Ledger</span>
            </div>
            <h2 class="font-display text-3xl md:text-5xl font-bold text-neutral-950 tracking-tight">
              Professional Experience
            </h2>
          </div>
          <p class="text-sm text-neutral-500 max-w-sm">
            Enterprise, fintech, and commercial engineering roles across Indonesia's technology sector.
          </p>
        </div>

        <!-- Primary Roles Ledger -->
        <div class="divide-y divide-neutral-200 border-t border-b border-neutral-200">
          <article
            v-for="exp in MAIN_EXPERIENCES"
            :key="exp.id"
            class="py-10 md:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10"
          >
            <!-- Left Meta Column -->
            <div class="md:col-span-4 space-y-1.5">
              <div class="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                {{ exp.period }}
              </div>
              <h3 class="font-display text-xl font-bold text-neutral-950">
                {{ exp.company }}
              </h3>
              <div v-if="exp.isPrimary" class="pt-1">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-blue-50 text-blue-700 border border-blue-200/80 text-[10px] font-semibold uppercase tracking-widest rounded-full">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span>Current Role</span>
                </span>
              </div>
            </div>

            <!-- Right Details Column -->
            <div class="md:col-span-8 space-y-5">
              <div>
                <h4 class="font-display text-lg md:text-xl font-semibold text-neutral-900 mb-2">
                  {{ exp.role }}
                </h4>
                <p class="text-sm md:text-base text-neutral-600 leading-relaxed">
                  {{ exp.summary }}
                </p>
              </div>

              <ul v-if="exp.highlights?.length" class="space-y-2.5">
                <li
                  v-for="(point, idx) in exp.highlights"
                  :key="idx"
                  class="flex items-start gap-3 text-sm text-neutral-600 leading-relaxed"
                >
                  <span class="text-neutral-400 select-none font-mono">&mdash;</span>
                  <span v-html="point"></span>
                </li>
              </ul>

              <div v-if="exp.tags?.length" class="flex flex-wrap gap-2 pt-2">
                <span
                  v-for="tag in exp.tags"
                  :key="tag"
                  class="text-[11px] font-medium text-neutral-600 bg-white border border-neutral-200 px-3 py-1 rounded-full"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </article>
        </div>

        <!-- Earlier & Freelance Roles -->
        <div class="mt-14">
          <div class="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 mb-6">
            Earlier &amp; Independent Engagements
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              v-for="item in FREELANCE_EXPERIENCES"
              :key="item.id"
              class="bg-white border border-neutral-200 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div class="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono mb-2">
                  <span>{{ item.period }}</span>
                  <span class="uppercase tracking-wider">{{ item.type || 'Freelance' }}</span>
                </div>
                <h4 class="font-display font-bold text-neutral-950 text-lg">{{ item.role }}</h4>
                <p class="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">{{ item.company }}</p>
                <p class="text-neutral-600 text-sm leading-relaxed">{{ item.summary }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 03 / SELECTED WORK & ARCHITECTURE (YIN — Deep Obsidian Black #0A0A0A) -->
    <section id="projects" class="py-24 md:py-32 px-6 bg-neutral-950 text-white">
      <div class="max-w-5xl mx-auto">
        <!-- Section Header -->
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div class="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-neutral-500 mb-4">
              <span>03</span>
              <span class="w-8 h-px bg-neutral-700"></span>
              <span>Selected Work</span>
            </div>
            <h2 class="font-display text-3xl md:text-5xl font-bold text-white tracking-tight">
              Production Case Studies
              <span class="font-serif italic font-normal text-blue-400 block sm:inline">&amp; Architecture</span>
            </h2>
          </div>
          <p class="text-sm text-neutral-400 max-w-sm leading-relaxed">
            Select any application or architectural highlight below to inspect its engineering challenge, design
            approach, and impact.
          </p>
        </div>

        <!-- Featured Projects Grid (Balanced 2-Column Grid) -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div
            v-for="(project, idx) in featuredProjects"
            :key="project.id"
            tabindex="0"
            role="button"
            aria-haspopup="dialog"
            :aria-label="`View case study for ${project.title}`"
            class="group bg-neutral-900/50 border border-neutral-800 hover:border-blue-500/50 rounded-2xl p-7 transition-all duration-300 cursor-pointer flex flex-col justify-between"
            @click="openProject(project, $event)"
            @keydown.enter.prevent="openProject(project, $event)"
            @keydown.space.prevent="openProject(project, $event)"
          >
            <div>
              <div class="flex items-center justify-between text-xs font-mono text-neutral-500 mb-6">
                <span>0{{ idx + 1 }} / {{ project.company }}</span>
                <span class="text-neutral-400 group-hover:text-blue-400 transition-colors">
                  Case Study &nearr;
                </span>
              </div>

              <div class="flex items-center gap-3 mb-3">
                <div
                  v-if="project.imageUrl"
                  class="w-10 h-10 rounded-xl overflow-hidden bg-white/10 p-1 border border-white/10 shrink-0 flex items-center justify-center"
                >
                  <img :src="project.imageUrl" :alt="project.title" class="w-full h-full object-contain rounded-lg" />
                </div>
                <h3 class="font-display text-2xl font-bold text-white tracking-tight">
                  {{ project.title }}
                </h3>
              </div>
              <p class="text-neutral-400 text-sm leading-relaxed mb-8">
                {{ project.summary }}
              </p>
            </div>

            <div class="flex flex-wrap gap-1.5 pt-4 border-t border-neutral-800/80">
              <span
                v-for="tag in project.tags"
                :key="tag"
                class="text-[11px] font-medium text-neutral-300 border border-neutral-800 px-2.5 py-0.5 rounded-full"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>

        <!-- Additional Commercial Projects (Sleek Tabular Ledger) -->
        <div class="mb-24">
          <div class="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500 mb-4">
            Additional Production Deliveries
          </div>
          <div class="divide-y divide-neutral-800/80 border-t border-b border-neutral-800/80">
            <div
              v-for="mini in otherProjects"
              :key="mini.id"
              tabindex="0"
              role="button"
              aria-haspopup="dialog"
              :aria-label="`View case study for ${mini.title}`"
              class="group py-4 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-neutral-900/50 transition-colors cursor-pointer"
              @click="openProject(mini, $event)"
              @keydown.enter.prevent="openProject(mini, $event)"
              @keydown.space.prevent="openProject(mini, $event)"
            >
              <div class="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                <h4 class="font-display font-bold text-white text-base group-hover:underline underline-offset-4">
                  {{ mini.title }}
                </h4>
                <span class="text-xs text-neutral-500">{{ mini.summary }}</span>
              </div>
              <div class="flex items-center gap-4 text-xs font-mono text-neutral-400 shrink-0">
                <span class="hidden md:inline text-neutral-600">{{ mini.platform }}</span>
                <span class="group-hover:text-white transition-colors">Inspect &rarr;</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Architectural & Engineering Highlights (Inside Yin Section) -->
        <div id="engineering-highlights" class="pt-16 border-t border-neutral-800">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500 block mb-2">
                Architectural Notes
              </span>
              <h3 class="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
                Engineering Problem Solving
              </h3>
            </div>
            <p class="text-xs text-neutral-400 max-w-xs">
              Core technical challenges, architectural trade-offs, and research explorations.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              v-for="item in ENGINEERING_HIGHLIGHTS"
              :key="item.id"
              tabindex="0"
              role="button"
              aria-haspopup="dialog"
              :aria-label="`View ${item.title} case details`"
              class="group bg-neutral-900/30 border border-neutral-800 hover:border-white/70 rounded-2xl p-7 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              @click="openHighlight(item, $event)"
              @keydown.enter.prevent="openHighlight(item, $event)"
              @keydown.space.prevent="openHighlight(item, $event)"
            >
              <div>
                <div class="flex items-center justify-between mb-4">
                  <h4 class="font-display text-xl font-bold text-white">
                    {{ item.title }}
                  </h4>
                  <span class="text-xs font-mono text-neutral-500 group-hover:text-white transition-colors">
                    Notes &nearr;
                  </span>
                </div>

                <div class="space-y-2.5 mb-6 text-sm">
                  <p class="text-neutral-300 leading-relaxed">
                    <span class="text-neutral-500 font-mono text-xs uppercase mr-1.5">Problem:</span>
                    {{ item.problem }}
                  </p>
                  <p class="text-neutral-400 leading-relaxed">
                    <span class="text-neutral-500 font-mono text-xs uppercase mr-1.5">Approach:</span>
                    {{ item.approach }}
                  </p>
                </div>
              </div>

              <div class="flex flex-wrap gap-1.5 pt-4 border-t border-neutral-800/80">
                <span
                  v-for="tag in item.tags"
                  :key="tag"
                  class="text-[11px] font-medium text-neutral-400 border border-neutral-800 px-2.5 py-0.5 rounded-full"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 04 / EDUCATION & PROFESSIONAL PATH (Yang — Crisp White) -->
    <section id="education" class="py-24 md:py-32 px-6 bg-white">
      <div class="max-w-5xl mx-auto space-y-16">
        <!-- Section Header -->
        <div>
          <div class="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 mb-4">
            <span>04</span>
            <span class="w-8 h-px bg-neutral-300"></span>
            <span>Education &amp; Mastery</span>
          </div>
          <h2 class="font-display text-3xl md:text-5xl font-bold text-neutral-950 tracking-tight">
            Academic &amp; Professional Path
          </h2>
        </div>

        <!-- Academic & Intensive Programs (2-Column Editorial Layout) -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
          <!-- Academic Column -->
          <div class="space-y-6">
            <h3 class="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 border-b border-neutral-200 pb-3">
              Formal Academic Degrees
            </h3>

            <div
              v-for="acad in ACADEMIC_EDUCATION"
              :key="acad.id"
              class="border border-neutral-200 rounded-2xl p-6 space-y-3"
            >
              <div class="flex items-center justify-between text-xs font-mono text-neutral-400">
                <span>{{ acad.badgeText }}</span>
                <span class="uppercase">{{ acad.levelLabel }}</span>
              </div>
              <div>
                <h4 class="font-display text-xl font-bold text-neutral-950">{{ acad.degree }}</h4>
                <p class="text-sm font-medium text-neutral-600">{{ acad.institution }}</p>
              </div>
              <p class="text-sm text-neutral-500 leading-relaxed">{{ acad.description }}</p>

              <div v-if="acad.sourceUrl" class="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs">
                <span class="text-neutral-400">{{ acad.footerLabel }}</span>
                <a
                  :href="acad.sourceUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-semibold text-neutral-950 hover:underline underline-offset-4"
                  @click="acad.analyticsId && trackSelectContent('button', acad.analyticsId)"
                >
                  Source Code &nearr;
                </a>
              </div>
            </div>
          </div>

          <!-- Intensive Programs Column -->
          <div class="space-y-6">
            <h3 class="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 border-b border-neutral-200 pb-3">
              Industry Bootcamps &amp; Fellowships
            </h3>

            <div class="divide-y divide-neutral-200 border border-neutral-200 rounded-2xl px-6">
              <div
                v-for="boot in BOOTCAMPS"
                :key="boot.id"
                class="py-5 space-y-1.5"
              >
                <div class="flex items-center justify-between text-xs font-mono">
                  <span class="font-semibold text-neutral-950 uppercase tracking-wider font-sans text-[11px]">
                    {{ boot.programBadge }}
                  </span>
                  <span
                    :class="
                      boot.isAwardBadge
                        ? 'px-2 py-0.5 bg-neutral-950 text-white rounded-full text-[10px] font-sans font-semibold'
                        : 'text-neutral-400'
                    "
                  >
                    {{ boot.organizerOrAward }}
                  </span>
                </div>
                <h4 class="font-display text-base font-bold text-neutral-950">{{ boot.title }}</h4>
                <p class="text-xs sm:text-sm text-neutral-500 leading-relaxed">{{ boot.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Horizontal Timeline: Dicoding x Google Multi-Platform App Developer -->
        <LearningPathTimeline />

        <!-- Verified Certifications Carousel -->
        <CertificateCarousel />
      </div>
    </section>

    <!-- 05 / JYASH — JAPANESE LEARNING PLATFORM (Yang — Crisp White & Editorial Monospace) -->
    <section
      v-if="isJyashSectionEnabled"
      id="jyash"
      class="py-24 md:py-32 px-6 border-t border-neutral-200 bg-white"
    >
      <div class="max-w-5xl mx-auto">
        <!-- Section Header -->
        <div class="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 mb-6">
          <span>05</span>
          <span class="w-8 h-px bg-neutral-300"></span>
          <span>Japanese Learning Platform</span>
        </div>

        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div class="max-w-2xl">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 text-neutral-800 text-[11px] font-mono font-semibold mb-4 border border-neutral-200">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Minna no Nihongo N5 &bull; Chapters 1–5 Available</span>
            </div>
            <h2 class="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-950 mb-4">
              JYash <span class="font-serif italic font-normal text-neutral-500">— Interactive Japanese Learning</span>
            </h2>
            <p class="text-neutral-600 text-sm sm:text-base leading-relaxed">
              A structured, self-paced learning platform integrating the standard Minna no Nihongo I curriculum with real-time simulators, stroke-order animated Kana &amp; Kanji, native Web Speech pronunciation, streak gamification, and cloud synchronization.
            </p>
          </div>

          <div class="shrink-0 flex flex-col sm:flex-row gap-3">
            <RouterLink
              to="/nihongo"
              class="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-neutral-950 hover:bg-neutral-800 text-white rounded-2xl text-xs font-semibold uppercase tracking-widest transition-all shadow-sm group"
            >
              <span>Launch JYash Platform</span>
              <span class="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </RouterLink>
          </div>
        </div>

        <!-- 4 Core Pillars Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <!-- Pillar 1: Huruf Kana -->
          <div class="bg-[#FAFAFA] border border-neutral-200 hover:border-neutral-950 rounded-3xl p-7 transition-all flex flex-col justify-between group">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">01 / KANA SYSTEM</span>
                <span class="text-[10px] font-mono px-2.5 py-1 rounded-full bg-neutral-200 text-neutral-800 font-bold">176 Characters</span>
              </div>
              <div class="flex items-center gap-3 mb-3">
                <span class="text-2xl font-serif font-black text-neutral-950">あ ア</span>
                <h3 class="font-display text-lg font-bold text-neutral-950">
                  Complete Hiragana &amp; Katakana
                </h3>
              </div>
              <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Featuring interactive stroke-order (Kakijun) animations powered by HanziWriter, native pronunciation audio, and character recognition quizzes. Covers Gojūon, Dakuon, Handakuon, and compound Yōon.
              </p>
            </div>
            <div class="pt-6 border-t border-neutral-200/60 mt-6 flex items-center justify-between text-[11px] font-mono text-neutral-500">
              <span>Stroke Order &bull; Native Audio</span>
              <span class="font-bold text-neutral-950 group-hover:translate-x-1 transition-transform">Explore &rarr;</span>
            </div>
          </div>

          <!-- Pillar 2: Kanji Foundation -->
          <div class="bg-[#FAFAFA] border border-neutral-200 hover:border-neutral-950 rounded-3xl p-7 transition-all flex flex-col justify-between group">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">02 / KANJI FOUNDATION</span>
                <span class="text-[10px] font-mono px-2.5 py-1 rounded-full bg-neutral-200 text-neutral-800 font-bold">80/20 Rule</span>
              </div>
              <div class="flex items-center gap-3 mb-3">
                <span class="text-2xl font-serif font-black text-neutral-950">日 本</span>
                <h3 class="font-display text-lg font-bold text-neutral-950">
                  N5 Kanji Foundation &amp; Radicals
                </h3>
              </div>
              <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Understand the fundamental principles of On'yomi (compound readings) vs. Kun'yomi (standalone Japanese readings) without rote memorization, backed by 45+ contextual Kanji for Chapters 1 through 5.
              </p>
            </div>
            <div class="pt-6 border-t border-neutral-200/60 mt-6 flex items-center justify-between text-[11px] font-mono text-neutral-500">
              <span>On'yomi &bull; Kun'yomi &bull; Bushu</span>
              <span class="font-bold text-neutral-950 group-hover:translate-x-1 transition-transform">Explore &rarr;</span>
            </div>
          </div>

          <!-- Pillar 3: Minna no Nihongo Bab 1-5 -->
          <div class="bg-[#FAFAFA] border border-neutral-200 hover:border-neutral-950 rounded-3xl p-7 transition-all flex flex-col justify-between group">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">03 / CURRICULUM</span>
                <span class="text-[10px] font-mono px-2.5 py-1 rounded-full bg-neutral-200 text-neutral-800 font-bold">Chapters 1–5</span>
              </div>
              <div class="flex items-center gap-3 mb-3">
                <span class="text-2xl font-serif font-black text-neutral-950">第 課</span>
                <h3 class="font-display text-lg font-bold text-neutral-950">
                  Structured Minna no Nihongo I
                </h3>
              </div>
              <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                8 modular sessions per chapter: thematic vocabulary, particle breakdowns (wa, mo, no, o, de, e, to), interactive matching cards, progressive quizzes, situational dialogues, and self-evaluation summaries.
              </p>
            </div>
            <div class="pt-6 border-t border-neutral-200/60 mt-6 flex items-center justify-between text-[11px] font-mono text-neutral-500">
              <span>8 Sessions per Chapter &bull; 5-Day Plan</span>
              <span class="font-bold text-neutral-950 group-hover:translate-x-1 transition-transform">Explore &rarr;</span>
            </div>
          </div>

          <!-- Pillar 4: Simulator & Feedback -->
          <div class="bg-[#FAFAFA] border border-neutral-200 hover:border-neutral-950 rounded-3xl p-7 transition-all flex flex-col justify-between group">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">04 / PRACTICE & FEEDBACK</span>
                <span class="text-[10px] font-mono px-2.5 py-1 rounded-full bg-neutral-200 text-neutral-800 font-bold">Interactive</span>
              </div>
              <div class="flex items-center gap-3 mb-3">
                <span class="text-2xl font-serif font-black text-neutral-950">話 す</span>
                <h3 class="font-display text-lg font-bold text-neutral-950">
                  Sentence Builder &amp; Feedback Hub
                </h3>
              </div>
              <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Random sentence generator to build grammatical reflexes, real-time conversation simulators, onboarding coachmark guides for first-time learners, and an integrated feedback loop for continuous platform improvements.
              </p>
            </div>
            <div class="pt-6 border-t border-neutral-200/60 mt-6 flex items-center justify-between text-[11px] font-mono text-neutral-500">
              <span>Simulator &bull; Feedback &bull; Cloud XP</span>
              <span class="font-bold text-neutral-950 group-hover:translate-x-1 transition-transform">Explore &rarr;</span>
            </div>
          </div>
        </div>

        <!-- Quick Summary Ribbon -->
        <div class="p-6 rounded-2xl bg-neutral-950 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div class="flex flex-wrap items-center gap-6 text-xs font-mono">
            <div class="flex items-center gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>176 Animated Kana Characters</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>45+ Essential N5 Kanji</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>Minna no Nihongo Chapters 1–5</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>Learner Feedback System</span>
            </div>
          </div>

          <RouterLink
            to="/nihongo"
            class="px-5 py-2.5 bg-white hover:bg-neutral-200 text-neutral-950 rounded-xl text-xs font-bold font-mono transition-all shrink-0 inline-flex items-center gap-2"
          >
            <span>Start Learning Now</span>
            <span>&rarr;</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 06 / TIPS & GUIDES (Dedicated Software Engineering Knowledge Base Section) -->
    <section id="tips" class="py-24 md:py-32 px-6 border-t border-neutral-200 bg-white">
      <div class="max-w-5xl mx-auto">
        <div class="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 mb-10">
          <span>{{ tipsSectionNumber }}</span>
          <span class="w-8 h-px bg-neutral-300"></span>
          <span>Engineering Tips &amp; Guides</span>
        </div>

        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
          <div>
            <h2 class="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-950 tracking-tight leading-tight">
              Software Architecture <span class="font-serif italic font-normal text-blue-600">Guides</span>
            </h2>
            <p class="text-sm sm:text-base text-neutral-600 mt-3 max-w-2xl leading-relaxed">
              Curated production blueprints, architectural foundations, and in-depth software design patterns in Dart &amp; Flutter.
            </p>
          </div>

          <!-- Actions & Carousel Scroll Controls -->
          <div class="flex items-center gap-4 self-end sm:self-auto shrink-0">
            <RouterLink
              to="/tips"
              class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-950 hover:text-blue-600 transition-colors group"
              @click="trackSelectContent('button', 'Home View All Tips Link')"
            >
              <span>Explore All Guides ({{ TIPS_ARTICLES.length }})</span>
              <span class="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
            </RouterLink>

            <div class="flex items-center gap-2 pl-2 border-l border-neutral-200">
              <button
                id="tips-prev-btn"
                type="button"
                aria-label="Scroll tips left"
                class="w-9 h-9 rounded-full border border-neutral-200 bg-white hover:border-neutral-950 text-neutral-600 hover:text-neutral-950 flex items-center justify-center transition-colors cursor-pointer"
                @click="scrollTipsPrev"
              >
                <ChevronLeftIcon class="w-4 h-4" />
              </button>
              <button
                id="tips-next-btn"
                type="button"
                aria-label="Scroll tips right"
                class="w-9 h-9 rounded-full border border-neutral-200 bg-white hover:border-neutral-950 text-neutral-600 hover:text-neutral-950 flex items-center justify-center transition-colors cursor-pointer"
                @click="scrollTipsNext"
              >
                <ChevronRightIcon class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <!-- Horizontal Swipeable Track for Tips (Generous, Non-Cramped Card Sizes) -->
        <div
          id="tips-carousel"
          ref="tipsCarouselRef"
          class="flex gap-6 overflow-x-auto pb-6 pt-2 scroll-smooth snap-x snap-mandatory no-scrollbar"
        >
          <RouterLink
            v-for="tip in featuredTips"
            :key="tip.slug"
            :to="`/tips/${tip.slug}`"
            class="group snap-start shrink-0 w-[310px] sm:w-[350px] md:w-[380px] bg-[#FAFAFA] border border-neutral-200 hover:border-neutral-950 rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-lg shadow-xs hover:-translate-y-1 relative"
            @click="trackSelectContent('button', `Home Click Tip ${tip.slug}`)"
          >
            <div>
              <div class="flex items-center justify-between gap-3 mb-5 text-xs font-mono">
                <span
                  class="px-3 py-1 rounded-full text-white text-[10px] font-bold uppercase tracking-wider whitespace-nowrap"
                  :class="
                    tip.slug === 'solid-principles'
                      ? 'bg-blue-600'
                      : tip.slug === 'injectable-guide'
                        ? 'bg-emerald-600'
                        : tip.slug === 'stream-guide'
                          ? 'bg-emerald-600'
                          : 'bg-amber-600'
                  "
                >
                  {{ tip.badge }}
                </span>
                <span class="text-neutral-500 text-[11px] flex items-center gap-1.5 font-mono whitespace-nowrap">
                  <ClockIcon class="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                  <span>{{ tip.readTime }}</span>
                </span>
              </div>

              <h3 class="font-display text-xl sm:text-2xl font-bold text-neutral-950 tracking-tight mb-2 group-hover:text-blue-600 transition-colors leading-snug">
                {{ tip.title }}
              </h3>

              <p class="font-serif italic text-xs sm:text-sm text-neutral-500 mb-4 line-clamp-1">
                {{ tip.subtitle }}
              </p>

              <p class="text-sm text-neutral-600 leading-relaxed mb-6 line-clamp-3">
                {{ tip.description }}
              </p>

              <div class="flex flex-wrap gap-2 mb-6">
                <span
                  v-for="tag in tip.tags.slice(0, 3)"
                  :key="tag"
                  class="px-2.5 py-1 rounded-md bg-white border border-neutral-200 text-neutral-700 text-[11px] font-mono whitespace-nowrap"
                >
                  #{{ tag }}
                </span>
                <span
                  v-if="tip.tags.length > 3"
                  class="px-2 py-1 text-neutral-400 text-[11px] font-mono whitespace-nowrap"
                >
                  +{{ tip.tags.length - 3 }}
                </span>
              </div>
            </div>

            <div class="pt-5 border-t border-neutral-200/80 flex items-center justify-between text-xs whitespace-nowrap">
              <span class="font-mono text-neutral-400 text-[11px]">
                {{ tip.sections.length }} Chapters &bull; Dart
              </span>
              <span class="font-semibold uppercase tracking-widest text-neutral-950 group-hover:text-blue-600 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-all">
                <span>Read Guide</span>
                <span>&rarr;</span>
              </span>
            </div>
          </RouterLink>

          <!-- 5th / Dedicated Knowledge Base Overview Card -->
          <RouterLink
            to="/tips"
            class="group snap-start shrink-0 w-[280px] sm:w-[320px] bg-neutral-950 text-white rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative"
            @click="trackSelectContent('button', 'Home Click All Tips Card')"
          >
            <div>
              <div class="text-[10px] font-mono uppercase tracking-[0.2em] text-blue-400 font-bold mb-4">
                Full Knowledge Base
              </div>
              <h3 class="font-display text-2xl font-bold text-white tracking-tight mb-3">
                Explore All {{ TIPS_ARTICLES.length }} Architecture Guides &rarr;
              </h3>
              <p class="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Filter by Software Architecture or Dart &amp; Flutter, search topics, and inspect academic citations and interactive Mermaid diagrams.
              </p>
            </div>

            <div class="pt-5 border-t border-neutral-800 flex items-center justify-between text-xs whitespace-nowrap">
              <span class="font-mono text-neutral-400 text-[11px]">
                {{ TIPS_ARTICLES.length }} Guides Available
              </span>
              <span class="font-semibold uppercase tracking-widest text-blue-400 group-hover:translate-x-1 transition-all inline-flex items-center gap-1">
                <span>Open Page</span>
                <span>&rarr;</span>
              </span>
            </div>
          </RouterLink>
        </div>

        <!-- Interactive Footnote Banner -->
        <div class="mt-10 p-6 rounded-2xl bg-[#FAFAFA] border border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center font-serif italic text-base shrink-0">
              &sect;
            </div>
            <div>
              <div class="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold">Architecture Knowledge Base</div>
              <p class="text-xs sm:text-sm text-neutral-700 font-medium">
                Deep architectural Mermaid diagrams, production-grade Dart codebases, and authoritative literature citations.
              </p>
            </div>
          </div>
          <RouterLink
            to="/tips"
            class="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-neutral-950 hover:bg-blue-600 text-white text-xs font-semibold uppercase tracking-widest rounded-full transition-all shrink-0 shadow-xs hover:shadow-md"
            @click="trackSelectContent('button', 'Home Open Full Tips Knowledge Base')"
          >
            <span>Open Knowledge Base</span>
            <span>&rarr;</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- BEYOND SOFTWARE (Editorial Carousel / Horizontal Scroll to /bio, /hobbies, /ideas, /mother-quotes) -->
    <section id="beyond-software" class="py-20 md:py-28 px-6 border-t border-neutral-200 bg-[#FAFAFA]">
      <div class="max-w-5xl mx-auto">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div class="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 mb-3">
              <span>{{ beyondSectionNumber }}</span>
              <span class="w-8 h-px bg-neutral-300"></span>
              <span>Beyond Software</span>
            </div>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-neutral-950 tracking-tight">
              Life, Discipline &amp; <span class="font-serif italic font-normal text-amber-600">Reflections</span>
            </h2>
            <p class="text-xs sm:text-sm text-neutral-500 mt-1 max-w-xl">
              Philosophy readings, strength training discipline, essays, and personal reflections outside of code.
            </p>
          </div>

          <!-- Carousel Scroll Controls -->
          <div class="flex items-center gap-2 self-end sm:self-auto shrink-0">
            <button
              id="beyond-prev-btn"
              type="button"
              aria-label="Scroll left"
              class="w-9 h-9 rounded-full border border-neutral-200 bg-white hover:border-neutral-950 text-neutral-600 hover:text-neutral-950 flex items-center justify-center transition-colors cursor-pointer"
              @click="scrollBeyondPrev"
            >
              <ChevronLeftIcon class="w-4 h-4" />
            </button>
            <button
              id="beyond-next-btn"
              type="button"
              aria-label="Scroll right"
              class="w-9 h-9 rounded-full border border-neutral-200 bg-white hover:border-neutral-950 text-neutral-600 hover:text-neutral-950 flex items-center justify-center transition-colors cursor-pointer"
              @click="scrollBeyondNext"
            >
              <ChevronRightIcon class="w-4 h-4" />
            </button>
          </div>
        </div>

        <!-- Horizontal Swipeable Track -->
        <div
          id="beyond-carousel"
          ref="beyondCarouselRef"
          class="flex gap-5 overflow-x-auto pb-4 pt-2 scroll-smooth snap-x snap-mandatory no-scrollbar"
        >
          <!-- 01. Bio -->
          <RouterLink
            to="/bio"
            class="group snap-start shrink-0 w-[290px] sm:w-[330px] md:w-[350px] bg-white border border-neutral-200 hover:border-neutral-950 rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-lg shadow-xs hover:-translate-y-1 min-h-[320px]"
          >
            <div>
              <div class="text-xs font-mono text-blue-600 font-semibold mb-4">01 / PROFILE</div>
              <h3 class="font-display text-xl font-bold text-neutral-950 mb-2">
                Biography &amp; Ethos
              </h3>
              <p class="text-sm text-neutral-500 leading-relaxed mb-6">
                Concise overview of my engineering philosophy, domain focus, and bilingual profile notes.
              </p>
            </div>
            <div class="text-xs font-semibold uppercase tracking-widest text-neutral-950 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
              <span>Read Bio</span>
              <span>&rarr;</span>
            </div>
          </RouterLink>

          <!-- 02. Hobbies -->
          <RouterLink
            to="/hobbies"
            class="group snap-start shrink-0 w-[290px] sm:w-[330px] md:w-[350px] bg-white border border-neutral-200 hover:border-neutral-950 rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-lg shadow-xs hover:-translate-y-1 min-h-[320px]"
            @click="trackSelectContent('button', 'Index View Hobbies Section')"
          >
            <div>
              <div class="text-xs font-mono text-emerald-600 font-semibold mb-4">02 / DISCIPLINE</div>
              <h3 class="font-display text-xl font-bold text-neutral-950 mb-2">
                Hobbies &amp; Passions
              </h3>
              <p class="text-sm text-neutral-500 leading-relaxed mb-6">
                Nietzschean philosophy readings, structured strength training, and deep mobile engine exploration.
              </p>
            </div>
            <div class="text-xs font-semibold uppercase tracking-widest text-neutral-950 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
              <span>Explore Hobbies</span>
              <span>&rarr;</span>
            </div>
          </RouterLink>

          <!-- 03. Ideas & Reflections -->
          <a
            href="/ideas"
            class="group snap-start shrink-0 w-[290px] sm:w-[330px] md:w-[350px] bg-neutral-950 text-white rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:bg-neutral-900 hover:shadow-xl shadow-xs hover:-translate-y-1 min-h-[320px]"
            @click.prevent="openIdeasModal('Index View Ideas Section')"
          >
            <div>
              <div class="text-xs font-mono text-amber-400 font-semibold mb-4">03 / ARCHIVE</div>
              <h3 class="font-display text-xl font-bold text-white mb-2">
                Ideas &amp; Reflections
              </h3>
              <p class="text-sm text-neutral-400 leading-relaxed mb-3">
                Personal essays and reading notes outside of code.
              </p>
              <p v-if="featuredIdea" class="font-serif italic text-xs text-neutral-300 border-l border-neutral-700 pl-3 py-0.5">
                Featured: &ldquo;{{ featuredIdea.title }}&rdquo;
              </p>
            </div>
            <div class="pt-6 text-xs font-semibold uppercase tracking-widest text-white inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
              <span>Open Archive</span>
              <span>&rarr;</span>
            </div>
          </a>

          <!-- 04. The Last Wealth (Mother Quotes Card) -->
          <RouterLink
            to="/mother-quotes"
            class="group snap-start shrink-0 w-[290px] sm:w-[330px] md:w-[350px] relative overflow-hidden rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 border border-neutral-200 hover:border-neutral-950 shadow-xs hover:shadow-lg hover:-translate-y-1 min-h-[320px]"
            @click="trackSelectContent('button', 'Index View Mother Quotes Card')"
          >
            <!-- Background Flower Painting -->
            <img
              src="/images/mother-flowers.jpg"
              alt="Floral oil painting background"
              class="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />

            <!-- Contrast Scrim: dark gradient vignette ensures high contrast readability -->
            <div
              class="absolute inset-0 bg-gradient-to-t from-neutral-950/95 via-neutral-950/65 to-neutral-950/35 transition-opacity duration-300 group-hover:opacity-90"
            ></div>

            <!-- Content Layer with Elegant Fonts -->
            <div class="relative z-10">
              <div class="flex items-center justify-between text-xs font-mono text-amber-200/90 mb-4 tracking-widest uppercase">
                <span>04 / REFLECTION</span>
                <span class="font-serif italic text-sm text-amber-100/70">&sect;</span>
              </div>
              <h3 class="font-serif text-2xl font-normal text-white tracking-tight mb-2 italic">
                The Last Wealth
              </h3>
              <p class="font-serif italic text-xs sm:text-sm text-neutral-200 leading-relaxed line-clamp-3">
                &ldquo;When everything that can be possessed is lost, never let that which makes us human disappear with it...&rdquo;
              </p>
            </div>

            <div class="relative z-10 pt-4 border-t border-white/20 text-xs font-semibold uppercase tracking-widest text-amber-100 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
              <span class="font-sans">Read Reflection</span>
              <span>&rarr;</span>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- YIN: Minimalist Monochrome Footer -->
    <footer class="bg-neutral-950 text-white py-20 px-6 border-t border-neutral-900">
      <div class="max-w-5xl mx-auto">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-16 border-b border-neutral-800">
          <div class="max-w-xl">
            <div class="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500 mb-3">
              Contact &amp; Dialogue
            </div>
            <h2 class="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
              Let's build something <span class="font-serif italic font-normal text-neutral-300">enduring.</span>
            </h2>
            <p class="text-neutral-400 text-sm sm:text-base leading-relaxed">
              Open to mobile engineering opportunities, architectural consulting, and professional connections.
            </p>
          </div>

          <div class="flex flex-wrap gap-3 shrink-0">
            <a
              href="mailto:yashagozwan13@gmail.com"
              class="px-7 py-3.5 bg-white hover:bg-neutral-200 text-neutral-950 rounded-full text-xs font-semibold uppercase tracking-widest transition-all"
              @click="trackSelectContent('button', 'Footer Email Me')"
            >
              yashagozwan13@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/yasha-gozwan-shuhada-b924a699/"
              target="_blank"
              rel="noopener noreferrer"
              class="px-6 py-3.5 border border-neutral-700 hover:border-white text-white rounded-full text-xs font-semibold uppercase tracking-widest transition-all"
              @click="trackSelectContent('button', 'Footer LinkedIn')"
            >
              LinkedIn &nearr;
            </a>
          </div>
        </div>

        <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div class="flex items-center gap-3 flex-wrap">
            <p>&copy; {{ new Date().getFullYear() }} Yasha Gozwan Shuhada. Crafted in monochrome.</p>
            <span class="text-neutral-700 hidden sm:inline">&bull;</span>
            <RouterLink to="/tips" class="hover:text-white transition-colors">Tips</RouterLink>
            <span class="text-neutral-700 hidden sm:inline">&bull;</span>
            <RouterLink to="/mother-quotes" class="hover:text-white transition-colors">Mother Quotes</RouterLink>
          </div>

          <div class="flex items-center gap-6">
            <a
              href="https://github.com/yashagozwan"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-white transition-colors"
              @click="trackSelectContent('button', 'Social GitHub')"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/yasha-gozwan-shuhada-b924a699"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-white transition-colors"
              @click="trackSelectContent('button', 'Social LinkedIn')"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/yashagozwan"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-white transition-colors"
              @click="trackSelectContent('button', 'Social Instagram')"
            >
              Instagram
            </a>
            <a
              href="https://x.com/letyasha"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-white transition-colors"
              @click="trackSelectContent('button', 'Social X')"
            >
              X
            </a>
          </div>
        </div>
      </div>
    </footer>

    <!-- Modals -->
    <IdeasNoticeModal :is-open="isIdeasModalOpen" @close="isIdeasModalOpen = false" />
    <HighlightDetailModal :highlight="activeHighlight" @close="closeHighlight" />
    <ProjectDetailModal :project="activeProject" @close="closeProject" />
  </div>
</template>
