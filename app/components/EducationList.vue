<script setup lang="ts">
import type { Education } from '#shared/data/profile'

defineProps<{
  entries: Education[]
  courseworkLabel?: string
}>()
</script>

<template>
  <div class="rows">
    <ResumeRow
      v-for="entry in entries"
      :key="entry.title"
      :period="entry.period"
      :title="entry.title"
      :organization="entry.school"
      :place="entry.place"
    >
      <template v-if="entry.grade || (courseworkLabel && (entry.summary || entry.coursework))">
        <p v-if="entry.grade" class="row-strong">{{ entry.grade }}</p>
        <p v-if="courseworkLabel && entry.summary">{{ entry.summary }}</p>
        <template v-if="courseworkLabel && entry.coursework">
          <p class="row-label">{{ courseworkLabel }}</p>
          <TagList :items="entry.coursework" />
        </template>
      </template>
    </ResumeRow>
  </div>
</template>
