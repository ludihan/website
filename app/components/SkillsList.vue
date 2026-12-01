<script setup lang="ts">
import { skills, type SkillGroup } from '#shared/data/profile'

const props = defineProps<{
  labels: Record<SkillGroup, string>
  languages?: { title: string, items: string[] }
}>()

const rows = computed(() => [
  ...(Object.keys(skills) as SkillGroup[]).map(group => ({
    title: props.labels[group],
    items: skills[group],
  })),
  ...(props.languages ? [props.languages] : []),
])
</script>

<template>
  <div class="rows">
    <div v-for="row in rows" :key="row.title" class="row skill-row grid">
      <h3>{{ row.title }}</h3>
      <TagList :items="row.items" />
    </div>
  </div>
</template>
