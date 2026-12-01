<script setup lang="ts">
const props = defineProps<{
  email: string
  label: string
  copiedLabel: string
}>()

const copied = ref(false)
let resetTimer: ReturnType<typeof setTimeout> | undefined

onBeforeUnmount(() => {
  clearTimeout(resetTimer)
})

async function handleClick() {
  if (!(await copyText(props.email))) return
  copied.value = true
  clearTimeout(resetTimer)
  resetTimer = setTimeout(() => {
    copied.value = false
  }, 2000)
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  }
  catch {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.cssText = 'position:fixed;opacity:0;pointer-events:none'
    document.body.append(area)
    area.select()
    try {
      return document.execCommand('copy')
    }
    catch {
      return false
    }
    finally {
      area.remove()
    }
  }
}
</script>

<template>
  <span class="copy-email-wrap">
    <button
      type="button"
      class="btn-link btn-copy"
      :aria-label="copied ? copiedLabel : label"
      :title="copied ? copiedLabel : label"
      @click="handleClick"
    >
      <svg
        v-if="copied"
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
      <svg
        v-else
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <rect x="9" y="9" width="12" height="12" rx="1.5" />
        <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
      </svg>
    </button>
    <span class="copy-email-tooltip" :class="{ 'is-visible': copied }" aria-hidden="true">
      {{ copiedLabel }}
    </span>
    <span class="sr-only" role="status" aria-live="polite">
      {{ copied ? copiedLabel : '' }}
    </span>
  </span>
</template>
