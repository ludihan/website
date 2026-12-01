<script setup lang="ts">
const props = defineProps<{
  timeZone: string
  locale: string
  fallback: string
}>()

const now = ref<string | null>(null)
let intervalId: ReturnType<typeof setInterval> | undefined

function startClock() {
  clearInterval(intervalId)
  const format = new Intl.DateTimeFormat(props.locale, {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: props.timeZone,
  })
  const tick = () => {
    now.value = format.format(new Date())
  }
  tick()
  intervalId = setInterval(tick, 15_000)
}

onMounted(startClock)
watch(() => [props.timeZone, props.locale], startClock)
onBeforeUnmount(() => clearInterval(intervalId))
</script>

<template>
  <time>{{ now ? `${now} · ${fallback}` : fallback }}</time>
</template>
