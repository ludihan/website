<script setup lang="ts">
defineProps<{
  items: string[]
}>()
</script>

<template>
  <ul class="tags">
    <li v-for="t in items" :key="t">{{ t }}</li>
  </ul>
</template>
