<script setup lang="ts">
defineProps<{
  title: string
}>()

const slots = useSlots()
</script>

<template>
  <header class="page-head">
    <h1 class="page-title">{{ title }}</h1>
    <div v-if="slots.default" class="page-lead grid">
      <slot />
    </div>
  </header>
</template>
