<script setup lang="ts">
defineProps<{
  period: string
  title: string
  organization: string
  place: string
}>()

const slots = useSlots()
</script>

<template>
  <article class="row grid">
    <p class="row-period">{{ period }}</p>
    <div class="row-title">
      <h3>{{ title }}</h3>
      <p>{{ organization }}, {{ place }}</p>
    </div>
    <div v-if="slots.default" class="row-detail">
      <slot />
    </div>
  </article>
</template>
