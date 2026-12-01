<script setup lang="ts">
defineProps<{
  n: number
  title: string
  more?: { href: string, label: string }
}>()
</script>

<template>
  <header class="sec-head grid">
    <span class="sec-no">{{ String(n).padStart(2, '0') }}</span>
    <h2 class="sec-title">{{ title }}</h2>
    <NuxtLink v-if="more" :to="more.href" class="sec-more">
      {{ more.label }} →
    </NuxtLink>
  </header>
</template>
