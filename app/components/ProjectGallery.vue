<script setup lang="ts">
import type { Locale } from '#shared/utils/i18n'
import type { Screenshot } from '#shared/data/projects'

interface Labels {
  enlarge: string
  close: string
  prev: string
  next: string
  show: string
  screenshots: string
}

const props = withDefaults(defineProps<{
  shots: Screenshot[]
  lang: Locale
  labels: Labels
  priority?: boolean
}>(), {
  priority: false,
})

const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const active = ref(0)
const index = ref(0)
const isOpen = ref(false)

const shot = computed(() => props.shots[index.value] ?? props.shots[0]!)
const activeShot = computed(() => props.shots[active.value] ?? props.shots[0]!)
const tall = computed(() => {
  const first = props.shots[0]
  return first ? first.height > first.width : false
})

function open(i: number) {
  index.value = i
  isOpen.value = true
  dialog.value?.showModal()
}

function close() {
  dialog.value?.close()
}

function step(delta: number) {
  index.value = (index.value + delta + props.shots.length) % props.shots.length
}

function handleBackdropClick(e: MouseEvent) {
  if (e.target === e.currentTarget) close()
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'ArrowLeft') step(-1)
  if (e.key === 'ArrowRight') step(1)
}

function handleClose() {
  isOpen.value = false
  if (!tall.value) active.value = index.value
}
</script>

<template>
  <div v-if="tall" class="showcase is-tall">
    <div class="stage">
      <button
        v-for="(s, i) in shots"
        :key="s.src"
        type="button"
        class="device"
        :aria-label="`${labels.enlarge}: ${s.alt[lang]}`"
        @click="open(i)"
      >
        <img
          :src="s.src"
          :width="s.width"
          :height="s.height"
          :alt="s.alt[lang]"
          :loading="priority && i === 0 ? 'eager' : 'lazy'"
          :fetchpriority="priority && i === 0 ? 'high' : undefined"
        >
      </button>
    </div>
  </div>

  <div v-else class="showcase">
    <button
      type="button"
      class="stage"
      :aria-label="`${labels.enlarge}: ${activeShot.alt[lang]}`"
      @click="open(active)"
    >
      <span class="window">
        <span class="window-view">
          <img
            v-for="(s, i) in shots"
            :key="s.src"
            :src="s.src"
            :width="s.width"
            :height="s.height"
            :alt="i === active ? s.alt[lang] : ''"
            :loading="priority && i === 0 ? 'eager' : 'lazy'"
            :fetchpriority="priority && i === 0 ? 'high' : undefined"
            :class="{ 'is-active': i === active }"
          >
        </span>
      </span>
    </button>

    <div v-if="shots.length > 1" class="filmstrip" role="group" :aria-label="labels.screenshots">
      <button
        v-for="(s, i) in shots"
        :key="s.src"
        type="button"
        :aria-pressed="i === active"
        :aria-label="`${labels.show}: ${s.alt[lang]}`"
        @click="active = i"
      >
        <img
          :src="s.src"
          :width="s.width"
          :height="s.height"
          alt=""
          :loading="priority && i === 0 ? 'eager' : 'lazy'"
        >
      </button>
    </div>
  </div>

  <dialog
    ref="dialog"
    class="lightbox"
    :aria-label="shot.alt[lang]"
    @click="handleBackdropClick"
    @keydown="handleKeydown"
    @close="handleClose"
  >
    <img
      v-if="isOpen"
      :key="shot.src"
      :src="shot.src"
      :width="shot.width"
      :height="shot.height"
      :alt="shot.alt[lang]"
    >
    <div class="lightbox-bar">
      <button type="button" :aria-label="labels.prev" @click="step(-1)">
        ‹
      </button>
      <span>{{ shot.alt[lang] }} · {{ index + 1 }}/{{ shots.length }}</span>
      <button type="button" :aria-label="labels.next" @click="step(1)">
        ›
      </button>
      <button type="button" class="lightbox-close" :aria-label="labels.close" @click="close">
        ✕
      </button>
    </div>
  </dialog>
</template>
