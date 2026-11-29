<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { Bars3BottomLeftIcon, XMarkIcon } from '@heroicons/vue/24/outline'

interface SectionItem {
  id: string
  title: string
  shortTitle?: string
}

const props = withDefaults(
  defineProps<{
    sections: SectionItem[]
    activeSectionId: string
    topicTitle?: string
    referenceTitle?: string
    referenceText?: string
  }>(),
  {
    topicTitle: 'Architecture Guide',
    referenceTitle: 'Academic Reference',
    referenceText: 'Synthesized from authoritative architectural literature and engineering practices.',
  },
)

const emit = defineEmits<{
  (e: 'select-section', id: string): void
}>()

const isMobileDrawerOpen = ref(false)
const asideRef = ref<HTMLElement | null>(null)

function toggleMobileDrawer() {
  isMobileDrawerOpen.value = !isMobileDrawerOpen.value
}

function handleItemClick(id: string) {
  emit('select-section', id)
  isMobileDrawerOpen.value = false
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && isMobileDrawerOpen.value) {
    isMobileDrawerOpen.value = false
  }
}

// Keep the active link visible in the sidebar if the sidebar has a scrollbar
watch(
  () => props.activeSectionId,
  (newId) => {
    if (!newId || typeof document === 'undefined') return
    const activeLink = asideRef.value?.querySelector(`a[href="#${CSS.escape(newId)}"]`) as HTMLElement | null
    if (activeLink) {
      activeLink.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
  },
)

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <!-- Mobile Sticky Trigger Bar -->
  <div class="lg:hidden w-full mb-6">
    <div class="sticky top-20 z-30 bg-white/95 backdrop-blur-md border border-neutral-200 rounded-2xl px-5 py-3.5 flex items-center justify-between shadow-xs">
      <button
        type="button"
        class="inline-flex items-center gap-2 text-xs font-mono font-semibold text-neutral-800 hover:text-neutral-950 transition-colors uppercase tracking-wider cursor-pointer"
        @click="toggleMobileDrawer"
      >
        <Bars3BottomLeftIcon class="w-4 h-4 text-neutral-950" />
        <span>Table of Contents</span>
      </button>

      <span class="text-[11px] font-mono text-neutral-400">
        {{ sections.length }} Chapters
      </span>
    </div>

    <!-- Mobile Slide-over Drawer / Accordion (Teleported to body to avoid clipping) -->
    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="isMobileDrawerOpen"
          class="lg:hidden fixed inset-0 z-50 bg-neutral-950/40 backdrop-blur-xs flex justify-end"
          @click.self="isMobileDrawerOpen = false"
        >
          <div class="w-full max-w-xs bg-white h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div class="flex items-center justify-between pb-4 border-b border-neutral-200 mb-6">
                <span class="text-xs font-mono uppercase tracking-[0.2em] font-bold text-neutral-950">
                  Table of Contents
                </span>
                <button
                  type="button"
                  class="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-neutral-950 cursor-pointer"
                  @click="isMobileDrawerOpen = false"
                >
                  <XMarkIcon class="w-4 h-4" />
                </button>
              </div>

              <nav class="space-y-1">
                <a
                  v-for="(item, index) in sections"
                  :key="item.id"
                  :href="`#${item.id}`"
                  class="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium transition-all"
                  :class="
                    activeSectionId === item.id
                      ? 'bg-neutral-950 text-white font-semibold shadow-xs ring-1 ring-blue-500/40'
                      : 'text-neutral-600 hover:text-blue-600 hover:bg-neutral-100'
                  "
                  @click.prevent="handleItemClick(item.id)"
                >
                  <span class="w-5 text-[10px] font-mono" :class="activeSectionId === item.id ? 'text-blue-400 font-bold' : 'text-neutral-400'">
                    {{ index < 9 ? `0${index + 1}` : index + 1 }}
                  </span>
                  <span class="line-clamp-1">{{ item.shortTitle || item.title }}</span>
                </a>
              </nav>
            </div>

            <div class="pt-6 border-t border-neutral-200 text-center">
              <span class="text-[11px] font-mono text-neutral-400">
                {{ topicTitle }}
              </span>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>

  <!-- Desktop Sticky Sidebar (Direct flex child with sticky self-start) -->
  <aside
    ref="asideRef"
    class="hidden lg:block w-72 shrink-0 sticky top-28 self-start max-h-[calc(100vh-8rem)] overflow-y-auto pr-4 scrollbar-thin"
    style="position: -webkit-sticky; position: sticky; top: 7rem;"
    aria-label="Table of Contents"
  >
    <div class="space-y-6">
      <div class="pb-3 border-b border-neutral-200 flex items-center justify-between">
        <div class="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 font-bold">
          <span class="w-1.5 h-1.5 rounded-full bg-neutral-950"></span>
          <span>Table of Contents</span>
        </div>
        <span class="text-[11px] font-mono text-neutral-400">
          {{ sections.length }} Chapters
        </span>
      </div>

      <nav class="space-y-1">
        <a
          v-for="(item, index) in sections"
          :key="item.id"
          :href="`#${item.id}`"
          class="group flex items-start gap-3 px-3 py-2 rounded-xl text-xs transition-all relative cursor-pointer"
          :class="
            activeSectionId === item.id
              ? 'bg-neutral-950 text-white font-semibold shadow-xs ring-1 ring-blue-500/30'
              : 'text-neutral-600 hover:text-blue-600 hover:bg-neutral-100/80 font-normal'
          "
          @click.prevent="handleItemClick(item.id)"
        >
          <span
            class="w-4 font-mono text-[10px] pt-0.5"
            :class="activeSectionId === item.id ? 'text-blue-400 font-bold' : 'text-neutral-400'"
          >
            {{ index < 9 ? `0${index + 1}` : index + 1 }}
          </span>
          <span class="leading-relaxed line-clamp-2">
            {{ item.shortTitle || item.title }}
          </span>
        </a>
      </nav>

      <div class="p-4 rounded-xl border border-amber-200/80 bg-amber-50/40 space-y-2">
        <div class="text-[10px] font-mono uppercase tracking-widest text-amber-700 font-bold">
          {{ referenceTitle }}
        </div>
        <p class="text-[11px] text-neutral-600 leading-relaxed">
          {{ referenceText }}
        </p>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
