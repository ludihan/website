<script setup lang="ts">
import type { Role } from '#shared/data/profile'

defineProps<{
  roles: Role[]
}>()
</script>

<template>
  <div class="rows">
    <ResumeRow
      v-for="r in roles"
      :key="r.org"
      :period="r.period"
      :title="r.title"
      :organization="r.org"
      :place="r.place"
    >
      <p>{{ r.summary }}</p>
      <TagList :items="r.stack" />
    </ResumeRow>
  </div>
</template>
