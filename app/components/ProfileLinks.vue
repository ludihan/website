<script setup lang="ts">
import { site } from '#shared/data/profile'

defineProps<{
  copy?: { label: string, copiedLabel: string }
}>()
</script>

<template>
  <ul class="profile-links">
    <li :class="{ 'profile-email': Boolean(copy) }">
      <a :href="`mailto:${site.email}`">{{ site.email }}</a>
      <CopyEmailButton
        v-if="copy"
        :email="site.email"
        :label="copy.label"
        :copied-label="copy.copiedLabel"
      />
    </li>
    <li>
      <a :href="site.linkedin" target="_blank" rel="me noopener noreferrer">
        LinkedIn ↗
      </a>
    </li>
    <li>
      <a :href="site.github" target="_blank" rel="me noopener noreferrer">
        GitHub ↗
      </a>
    </li>
  </ul>
</template>
